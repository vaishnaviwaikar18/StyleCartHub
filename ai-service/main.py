import os
from io import BytesIO

import requests
from PIL import Image, UnidentifiedImageError
from dotenv import load_dotenv

from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

CLOUDFLARE_API_TOKEN = os.getenv("CLOUDFLARE_API_TOKEN")
CLOUDFLARE_ACCOUNT_ID = os.getenv("CLOUDFLARE_ACCOUNT_ID")

CLOUDFLARE_MODEL = "@cf/black-forest-labs/flux-2-klein-4b"
MAX_FILE_SIZE = 10 * 1024 * 1024

ALLOWED_TYPES = {
    "image/jpeg",
    "image/png",
    "image/webp",
}

app = FastAPI(
    title="StyleCartHub AI Service",
    description="AI-powered fashion customization API",
    version="1.2.0",
)

FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "https://style-cart-hub.vercel.app"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://style-cart-hub.vercel.app",
        FRONTEND_URL,
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# IMAGE VALIDATION
# --------------------------------------------------

def detect_image_type(data: bytes):
    if data.startswith(b"\xff\xd8\xff"):
        return "image/jpeg"

    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return "image/png"

    if (
        len(data) >= 12
        and data[:4] == b"RIFF"
        and data[8:12] == b"WEBP"
    ):
        return "image/webp"

    return None


async def validate_uploaded_image(image: UploadFile):
    image_data = await image.read(MAX_FILE_SIZE + 1)

    if not image_data:
        raise HTTPException(
            status_code=400,
            detail="Empty image.",
        )

    if len(image_data) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Image must be 10 MB or less.",
        )

    detected_type = detect_image_type(image_data)

    if detected_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Invalid image. Upload a valid JPG, PNG or WEBP.",
        )

    try:
        with Image.open(BytesIO(image_data)) as check:
            check.verify()

    except (UnidentifiedImageError, OSError, ValueError):
        raise HTTPException(
            status_code=400,
            detail="The uploaded image file is corrupted or invalid.",
        )

    return image_data, detected_type


# --------------------------------------------------
# AI CUSTOMIZATION PROMPT
# --------------------------------------------------

def create_customization_prompt(
    category: str,
    color: str,
    fabric: str,
    work_type: str,
    region: str,
    description: str,
    secondary_color: str = "",
    color_mode: str = "Single Colour",
    color_placement: str = "",
    decoration_intensity: str = "Moderate",
    sleeve_style: str = "",
    fit_style: str = "",
    tag_style: str = "",
) -> str:

    category = category.strip().lower()
    color = color.strip()
    secondary_color = secondary_color.strip()
    fabric = fabric.strip()
    work_type = work_type.strip()
    region = region.strip()
    color_mode = color_mode.strip()
    color_placement = color_placement.strip()
    decoration_intensity = decoration_intensity.strip()
    description = description.strip()

    # --------------------------------------------------
    # JEANS CUSTOMIZATION
    # --------------------------------------------------

    if category == "jeans":

        if color_mode == "Dual Colour":

            if not secondary_color:
                raise HTTPException(
                    status_code=400,
                    detail="A secondary colour is required for dual-colour jeans.",
                )

            color_instruction = (
                f"Use {color} as the primary denim colour and "
                f"{secondary_color} as the secondary denim colour. "
                f"Apply the colours according to this arrangement: "
                f"{color_placement or 'customer-selected panels'}. "
                "Create realistic dyed denim panels with clean "
                "colour boundaries."
            )

        elif color_mode in ["Gradient/Ombre", "Gradient / Ombre"]:

            color_instruction = (
                f"Create a natural denim gradient using {color} "
                f"and {secondary_color or color}. "
                "Blend the shades smoothly while preserving "
                "the visible denim weave."
            )

        elif color_mode in ["Washed/Faded", "Washed / Faded"]:

            color_instruction = (
                f"Create realistic washed and faded denim in {color}, "
                "with natural tonal variation and authentic denim texture."
            )

        else:

            color_instruction = (
                f"Use {color} as the main denim colour throughout "
                "the selected area."
            )

        decoration_instruction = (
            f"Apply {work_type} with {decoration_intensity} intensity. "
            f"Selected decoration region: {region}."
        )

        prompt = f"""
Create a photorealistic premium fashion product photograph
by editing the uploaded jeans image.

ORIGINAL GARMENT:
Use the uploaded jeans as the exact base garment.

Preserve the original jeans silhouette, fit, waist height,
waistband, belt loops, button, zipper, front and back pockets,
seams, stitching, leg width and length.

DENIM COLOUR CUSTOMIZATION:
{color_instruction}

DENIM FABRIC:
Use {fabric} with realistic denim weave, authentic texture,
natural folds, stitching and believable fabric depth.

DECORATIVE WORK:
{decoration_instruction}

FLOWERS:
If floral decoration is requested, create realistic three-dimensional
flowers or detailed embroidery with individual petals, visible
texture, natural depth and believable attachment to the denim.

PEARLS:
If pearls are requested, create individual rounded pearl
embellishments with realistic pearl luster, highlights and
subtle contact shadows.

DIAMONDS AND CRYSTALS:
If diamonds, crystals, rhinestones or stones are requested,
create individual faceted embellishments with realistic reflections,
sparkle, highlights and natural shadows.

NET AND LACE:
If net or lace is requested, create realistic mesh or lace panels
with visible fine threads and natural integration into the denim.

COLOURFUL ARTWORK:
If colourful artwork is requested, create detailed vibrant
hand-painted, printed or embroidered patterns.

PATCHWORK:
If patchwork is requested, create realistic fabric patches
with visible edges and stitching.

DECORATION PLACEMENT:
Apply the decorative design only to the selected region:
{region}.

Respect the requested placement:
{color_placement or region}.

Do not randomly cover the entire garment.

CUSTOMER INSTRUCTIONS:
{description}

REALISM:
All decorative elements must look physically attached to the denim.
They must follow the jeans' folds, perspective, lighting and shadows.

Keep the denim texture visible wherever possible.

FINAL REQUIREMENTS:
Do not replace the jeans with another garment.
Do not change the original fit, silhouette or construction.
Do not add extra legs, pockets, buttons or accessories.
Keep the original camera angle, person, pose and background unchanged.

Produce one clean, realistic, high-quality fashion product photograph.
"""

        return prompt.strip()

    # --------------------------------------------------
    # T-SHIRT CUSTOMIZATION
    # --------------------------------------------------

    if category == "tshirt":

        if color_mode == "Dual Colour":

            if not secondary_color:
                raise HTTPException(
                    status_code=400,
                    detail="A second colour is required for dual-colour T-shirts."
                )

            color_instruction = (
                f"Use {color} as the primary colour and "
                f"{secondary_color} as the secondary colour. "
                f"Apply the combination as follows: "
                f"{color_placement or 'balanced garment panels'}."
            )

        elif color_mode in ["Gradient / Ombre", "Gradient/Ombre"]:

            color_instruction = (
                f"Create a smooth, realistic colour gradient "
                f"from {color} to {secondary_color or color}."
            )

        else:

            color_instruction = (
                f"Use {color} consistently as the main T-shirt colour."
            )

        prompt = f"""
Create a photorealistic premium e-commerce fashion photograph
by editing the uploaded T-shirt.

GARMENT SHAPE (IMPORTANT):
Change the actual T-shirt construction to
{fit_style or 'Regular Fit'} with {sleeve_style or 'Half Sleeves'}.

These are physical garment-shape instructions, not printed graphics.

A Crop Fit must have a visibly shorter body ending above the waist.

An Oversized Fit must have a loose, wider body, dropped shoulders
and relaxed proportions.

Sleeveless must remove the sleeves cleanly while retaining
realistic armhole binding.

Full Sleeves must extend to the wrists.

Half Sleeves must end around the upper arm.

COLOUR:
{color_instruction}

FABRIC:
Use {fabric} with visible realistic knit texture,
stitching, folds and natural fabric weight.

DESIGN:
Apply {work_type} to {region} with {decoration_intensity} intensity.

TAG / LABEL:
{tag_style or 'No Tag'}.

If a tag is requested, add a small realistic sewn or woven label
in a plausible garment location. Do not add unrelated brand names
or invented text.

EMBELLISHMENTS:
If pearls are requested, show individual glossy pearls
with contact shadows.

If diamonds, rhinestones or stones are requested,
show small faceted reflective pieces with realistic sparkle.

Keep embellishments physically attached to the fabric.

Printed graphics must look like ink or screen printing.
Embroidery must show thread texture.

CUSTOMER INSTRUCTIONS:
{description}

Preserve the original person, pose, camera angle and background.

Keep the garment recognizably a T-shirt, with believable seams,
neckline and construction.

Do not add extra limbs or clothing.

The requested sleeve and fit changes must be clearly visible.

Produce one clean, realistic, high-quality fashion product photograph.
"""

        return prompt.strip()

    # --------------------------------------------------
    # LEHENGA CUSTOMIZATION
    # --------------------------------------------------

    if category == "lehenga":

        if color_mode == "Dual Colour":

            if not secondary_color:
                raise HTTPException(
                    status_code=400,
                    detail="A secondary colour is required for a dual-colour lehenga.",
                )

            color_instruction = (
                f"Use {color} as the primary colour and {secondary_color} "
                f"as the secondary colour. Apply this combination according "
                f"to the selected arrangement: "
                f"{color_placement or 'balanced skirt, blouse and dupatta panels'}. "
                "Keep the colour boundaries intentional, elegant and clean."
            )

        elif color_mode in ["Gradient / Ombre", "Gradient/Ombre"]:

            color_instruction = (
                f"Create a smooth, luxurious ombre effect blending {color} "
                f"into {secondary_color or color}. Make the transition gradual "
                "and preserve realistic fabric texture and folds."
            )

        else:

            color_instruction = (
                f"Use {color} as the consistent main colour throughout "
                "the selected lehenga area. Preserve natural tonal variation "
                "caused by fabric folds and lighting."
            )

        prompt = f"""
Create a photorealistic premium Indian ethnic-wear product photograph
by editing the uploaded lehenga image.

ORIGINAL GARMENT — PRESERVE IT:
Use the uploaded lehenga as the exact base garment. Preserve its original
silhouette, skirt flare, number and arrangement of panels, pleats, waist,
blouse shape, neckline, sleeves, dupatta shape and drape, proportions,
stitching, folds, camera angle, person, pose and background.
Do not redesign the garment or replace it with a different outfit.

COLOUR CUSTOMIZATION:
{color_instruction}

FABRIC:
Use {fabric} with realistic textile grain, weave, sheen, weight, folds
and natural draping. The material must look like real {fabric}, not plastic
or a flat digital surface.

EMBROIDERY AND DECORATIVE WORK:
Apply {work_type} to the selected area: {region}.
Decoration intensity: {decoration_intensity}.
Follow the selected placement carefully. Do not spread decoration onto
unselected garment sections. Create fine, detailed workmanship that looks
stitched, embroidered or attached to the fabric.

EMBELLISHMENT REALISM:
If pearls are selected, create individual small pearls with rounded
surfaces, soft lustre, realistic highlights and tiny contact shadows.
If Kundan, stones, diamonds, crystals or rhinestones are selected,
create individually placed faceted pieces with believable reflections,
subtle sparkle and secure attachment.
If sequins or beads are selected, show distinct small elements sewn
onto the textile, not oversized glowing dots.
If zari, zardozi, resham, aari, dabka, gota patti or thread embroidery
is selected, show visible metallic or coloured threads, raised stitching
and intricate handcrafted detail appropriate to the chosen technique.

FLORAL DETAILS:
If floral work, 3D flowers, rose appliques or floral embroidery are selected,
create realistic flowers with individually defined petals, layered depth,
natural fabric or thread texture and believable attachment to the garment.
Flowers should look like carefully crafted textile embellishments,
not stickers, flat clip art or artificial floating objects.

MOTIFS AND PATTERNS:
If paisley, peacock, botanical, geometric or other motifs are requested,
render them as refined embroidery or embellishment integrated into
the fabric. Keep the pattern scale and spacing elegant and consistent.

PLACEMENT:
Selected customization region: {region}.
Selected colour arrangement: {color_placement or "Not separately specified"}.
Respect these selections exactly. Keep borders, skirt panels, blouse,
neckline, sleeves, waistband and dupatta distinct. Do not add decoration
to every area unless the customer selected an all-over design.

DECORATION BALANCE:
Subtle means delicate and sparse details.
Moderate means balanced, clearly visible craftsmanship.
Heavy means dense, elaborate decoration while retaining visible fabric.
Bridal-level styling means rich, intricate detailing without obscuring
the original garment construction or changing its silhouette.

CUSTOMER INSTRUCTIONS:
{description or "No additional instructions."}

FINAL QUALITY REQUIREMENTS:
The result must look like a real premium Indian lehenga photographed
for an e-commerce fashion catalogue.
All stones, pearls, embroidery and flowers must follow the fabric folds,
perspective, lighting and shadows and appear physically attached.
Preserve the original person, pose, garment proportions and background.
Do not add extra garments, extra limbs, random jewellery, text, logos
or unrelated accessories.
Produce one clean, realistic, high-resolution fashion product photograph.
"""

        return prompt.strip()

    # --------------------------------------------------
    # GENERAL PROMPT FOR OTHER GARMENTS
    # --------------------------------------------------

    prompt = f"""
Edit the uploaded fashion garment photograph.

Garment category: {category}.
Target colour: {color}.
Secondary colour: {secondary_color or "Not specified"}.
Colour mode: {color_mode}.
Colour placement: {color_placement or "Selected region"}.
Fabric: {fabric}.
Decorative work: {work_type}.
Decoration intensity: {decoration_intensity}.
Customization region: {region}.

Additional customer instructions:
{description}

Preserve the original garment design, silhouette, construction,
stitching, folds, pleats, sleeves, neckline, drape, proportions,
lighting, shadows and realistic fabric texture.

Keep the person, pose and background unchanged.

Apply the requested customization naturally and realistically.

Create a high-quality photorealistic fashion product photograph.
"""

    return prompt.strip()


# --------------------------------------------------
# HOME
# --------------------------------------------------

@app.get("/")
def home():
    return {
        "message": "Welcome to StyleCartHub AI Service",
        "status": "running",
    }


# --------------------------------------------------
# HEALTH CHECK
# --------------------------------------------------

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "StyleCartHub AI Service",
    }


# --------------------------------------------------
# CONFIGURATION CHECK
# --------------------------------------------------

@app.get("/config-check")
def config_check():
    return {
        "cloudflare_api_token_configured": bool(
            CLOUDFLARE_API_TOKEN
        ),
        "cloudflare_account_id_configured": bool(
            CLOUDFLARE_ACCOUNT_ID
        ),
        "model": CLOUDFLARE_MODEL,
    }


# --------------------------------------------------
# UPLOAD GARMENT
# --------------------------------------------------

@app.post("/customize/upload")
async def upload_garment(
    image: UploadFile = File(...),
    color: str = Form(...),
    fabric: str = Form(...),
    work_type: str = Form(...),
    region: str = Form("whole garment"),
    description: str = Form(""),
):

    image_data, detected_type = await validate_uploaded_image(image)

    if not color.strip() or not fabric.strip() or not work_type.strip():
        raise HTTPException(
            status_code=400,
            detail="Colour, fabric and work type are required.",
        )

    prompt = (
        f"Customize the {region} of the garment. "
        f"Target colour: {color}. "
        f"Fabric: {fabric}. "
        f"Decorative work: {work_type}. "
        f"Additional instructions: {description}. "
        "Preserve the original garment shape, folds, drape, "
        "lighting, shadows and realistic fabric texture."
    )

    return {
        "success": True,
        "message": "Garment uploaded and validated successfully.",
        "filename": image.filename,
        "content_type": detected_type,
        "file_size_bytes": len(image_data),
        "generated_prompt": prompt,
        "ai_generation_started": False,
    }


# --------------------------------------------------
# GENERATE CUSTOMIZED GARMENT
# --------------------------------------------------

@app.post("/customize/generate")
async def generate_garment(
    image: UploadFile = File(...),

    color: str = Form(...),
    fabric: str = Form(...),
    work_type: str = Form(...),

    category: str = Form("other"),
    region: str = Form("whole garment"),
    description: str = Form(""),

    secondary_color: str = Form(""),
    color_mode: str = Form("Single Colour"),
    color_placement: str = Form(""),
    decoration_intensity: str = Form("Moderate"),

    sleeve_style: str = Form(""),
    fit_style: str = Form(""),
    tag_style: str = Form(""),

    confirm_generation: bool = Form(False),
):

    # Validate image
    image_data, detected_type = await validate_uploaded_image(image)

    # Validate required fields
    if not color.strip() or not fabric.strip() or not work_type.strip():
        raise HTTPException(
            status_code=400,
            detail="Colour, fabric and work type are required.",
        )

    # Prepare AI prompt
    prompt = create_customization_prompt(
        category=category,
        color=color,
        fabric=fabric,
        work_type=work_type,
        region=region,
        description=description,
        secondary_color=secondary_color,
        color_mode=color_mode,
        color_placement=color_placement,
        decoration_intensity=decoration_intensity,
        sleeve_style=sleeve_style,
        fit_style=fit_style,
        tag_style=tag_style,
    )

    # Return preview without generating an image
    if not confirm_generation:
        return {
            "success": True,
            "mode": "preview_only",
            "model": CLOUDFLARE_MODEL,
            "message": "Prompt prepared. No generation started.",
            "customization_prompt": prompt,
        }

    # Check credentials
    if not CLOUDFLARE_API_TOKEN or not CLOUDFLARE_ACCOUNT_ID:
        raise HTTPException(
            status_code=503,
            detail="Cloudflare credentials are missing.",
        )

    try:

        # Convert uploaded image to JPEG
        original = Image.open(BytesIO(image_data)).convert("RGB")

        original.thumbnail((511, 511))

        image_buffer = BytesIO()

        original.save(
            image_buffer,
            format="JPEG",
            quality=90,
        )

        image_buffer.seek(0)

        # Cloudflare API URL
        url = (
            "https://api.cloudflare.com/client/v4/accounts/"
            f"{CLOUDFLARE_ACCOUNT_ID}/ai/run/{CLOUDFLARE_MODEL}"
        )

        headers = {
            "Authorization": f"Bearer {CLOUDFLARE_API_TOKEN}",
        }

        files = {
            "input_image_0": (
                "garment.jpg",
                image_buffer,
                "image/jpeg",
            ),
        }

        data = {
            "prompt": prompt,
            "width": "1024",
            "height": "1024",
        }

        # Send generation request
        response = requests.post(
            url,
            headers=headers,
            files=files,
            data=data,
            timeout=300,
        )

        if not response.ok:
            print(
                "Cloudflare API error:",
                response.status_code,
                response.text,
            )

            raise HTTPException(
                status_code=502,
                detail=f"Cloudflare API error ({response.status_code}).",
            )

        result = response.json()

        image_base64 = result.get(
            "result", {}
        ).get("image")

        if not image_base64:
            raise HTTPException(
                status_code=502,
                detail="Cloudflare returned no generated image.",
            )

        return {
            "success": True,
            "mode": "generated",
            "message": "Garment customization completed.",
            "model": CLOUDFLARE_MODEL,
            "generated_image": image_base64,
            "customization_prompt": prompt,
        }

    except HTTPException:
        raise

    except Exception as error:
        print(
            "Cloudflare generation error:",
            repr(error),
        )

        raise HTTPException(
            status_code=502,
            detail="Image generation failed. Check backend terminal.",
        )