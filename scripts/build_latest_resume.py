"""Generate and export Rajashekhar Amarappagol's updated single-page resume."""

import os
import sys
import docx
import pymupdf
import win32com.client
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import parse_xml
from docx.shared import Inches, Pt, RGBColor

DOCX_OUT = r"C:\Users\Rajashekhar\Downloads\Rajashekhar_Amarappagol_Resume.docx"
PDF_OUT = r"C:\Users\Rajashekhar\Downloads\Rajashekhar_Amarappagol_Resume.pdf"
PORTFOLIO_PDF_OUT = r"c:\Projects\premium-portfolio\public\resume.pdf"
PREVIEW_OUT = r"C:\Users\Rajashekhar\Downloads\resume_preview.png"


def format_run(
    run,
    *,
    font_name: str = "Calibri",
    size_pt: float = 8.9,
    bold: bool = False,
    italic: bool = False,
    color_rgb: tuple[int, int, int] = (0x1E, 0x29, 0x3B),
) -> None:
    """Apply consistent typography styling to a python-docx run."""
    run.font.name = font_name
    run.font.size = Pt(size_pt)
    run.bold = bold
    run.italic = italic
    run.font.color.rgb = RGBColor(*color_rgb)


def add_hyperlink(
    paragraph,
    url: str,
    text: str,
    *,
    color: str = "1D4ED8",
    underline: bool = True,
    font_size: float = 8.8,
    bold: bool = False,
) -> None:
    """Append a native clickable OOXML hyperlink to a paragraph."""
    r_id = paragraph.part.relate_to(
        url, docx.opc.constants.RELATIONSHIP_TYPE.HYPERLINK, is_external=True
    )
    u_xml = '<w:u w:val="single"/>' if underline else ""
    b_xml = "<w:b/>" if bold else ""
    sz_val = int(round(font_size * 2))
    hyperlink_xml = (
        f'<w:hyperlink xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '
        f'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:id="{r_id}">'
        f"<w:r><w:rPr>"
        f'<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/>'
        f'<w:color w:val="{color}"/>'
        f"{u_xml}{b_xml}"
        f'<w:sz w:val="{sz_val}"/>'
        f'</w:rPr><w:t xml:space="preserve">{text}</w:t></w:r>'
        f"</w:hyperlink>"
    )
    paragraph._p.append(parse_xml(hyperlink_xml))


def add_section_heading(doc: docx.Document, title: str, space_before: float = 7.5) -> None:
    """Add an uppercase navy section heading with a bottom rule."""
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after = Pt(2.0)
    p.paragraph_format.line_spacing = 1.0
    p_bdr = parse_xml(
        r'<w:pBdr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
        r'<w:bottom w:val="single" w:color="1E3A8A" w:sz="6" w:space="2"/>'
        r"</w:pBdr>"
    )
    p._p.get_or_add_pPr().append(p_bdr)
    run = p.add_run(title.upper())
    format_run(run, size_pt=9.8, bold=True, color_rgb=(0x1E, 0x3A, 0x8A))


def add_bullet(doc: docx.Document, text: str, *, lead_bold: str = "", space_after: float = 2.0, size_pt: float = 8.75) -> None:
    """Add a consistently indented bullet point with blue glyph and dark slate copy."""
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.18)
    p.paragraph_format.first_line_indent = Inches(-0.11)
    p.paragraph_format.space_before = Pt(0.8)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.08
    r_dot = p.add_run("•  ")
    format_run(r_dot, size_pt=8.4, bold=True, color_rgb=(0x25, 0x63, 0xEB))
    if lead_bold:
        r_lead = p.add_run(lead_bold)
        format_run(r_lead, size_pt=size_pt, bold=True, color_rgb=(0x33, 0x41, 0x55))
    r_txt = p.add_run(text)
    format_run(r_txt, size_pt=size_pt, color_rgb=(0x1E, 0x29, 0x3B))


def add_project_block(
    doc: docx.Document,
    *,
    title: str,
    role_desc: str,
    tech_str: str,
    live_url: str | None,
    live_label: str,
    github_url: str | None,
    bullets: list[str],
    space_before: float = 6.0,
) -> None:
    """Render a project header with links, tech stack line, and concise impact bullets."""
    p_title = doc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(space_before)
    p_title.paragraph_format.space_after = Pt(0.6)
    p_title.paragraph_format.line_spacing = 1.05

    format_run(p_title.add_run(title), size_pt=9.5, bold=True, color_rgb=(0x0F, 0x17, 0x2A))
    format_run(p_title.add_run(f" — {role_desc}"), size_pt=8.85, color_rgb=(0x47, 0x55, 0x69))

    if live_url or github_url:
        format_run(p_title.add_run("  |  "), size_pt=8.85, color_rgb=(0x47, 0x55, 0x69))
    if live_url:
        add_hyperlink(p_title, live_url, live_label, font_size=8.75, bold=True)
        if github_url:
            format_run(p_title.add_run("  •  "), size_pt=8.75, color_rgb=(0x64, 0x74, 0x8B))
    if github_url:
        add_hyperlink(p_title, github_url, "GitHub", font_size=8.75, bold=True)

    p_tech = doc.add_paragraph()
    p_tech.paragraph_format.space_before = Pt(0)
    p_tech.paragraph_format.space_after = Pt(1.2)
    p_tech.paragraph_format.line_spacing = 1.0
    format_run(p_tech.add_run("Tech Stack: "), size_pt=8.5, bold=True, color_rgb=(0x47, 0x55, 0x69))
    format_run(p_tech.add_run(tech_str), size_pt=8.5, italic=True, color_rgb=(0x25, 0x63, 0xEB))

    for idx, bullet in enumerate(bullets):
        is_last = idx == len(bullets) - 1
        add_bullet(doc, bullet, space_after=2.8 if is_last else 1.6, size_pt=8.7)


def add_achievement_block(doc: docx.Document, *, title: str, org_date: str, detail: str, space_before: float = 4.0) -> None:
    """Render a standardized achievement title row plus 1-line impact bullet."""
    p_ach = doc.add_paragraph()
    p_ach.paragraph_format.space_before = Pt(space_before)
    p_ach.paragraph_format.space_after = Pt(0.6)
    p_ach.paragraph_format.line_spacing = 1.05
    format_run(p_ach.add_run(f"{title}  |  "), size_pt=8.95, bold=True, color_rgb=(0x0F, 0x17, 0x2A))
    format_run(p_ach.add_run(org_date), size_pt=8.65, color_rgb=(0x47, 0x55, 0x69))
    add_bullet(doc, detail, space_after=2.2, size_pt=8.7)


def build_resume(output_docx: str) -> None:
    doc = docx.Document()
    for section in doc.sections:
        section.page_width = Inches(8.27)
        section.page_height = Inches(11.69)
        section.top_margin = Inches(0.42)
        section.bottom_margin = Inches(0.42)
        section.left_margin = Inches(0.46)
        section.right_margin = Inches(0.46)

    # 1. HEADER
    p_name = doc.add_paragraph()
    p_name.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(1.5)
    format_run(p_name.add_run("RAJASHEKHAR AMARAPPAGOL"), size_pt=19.0, bold=True, color_rgb=(0x0F, 0x17, 0x2A))

    p_sub = doc.add_paragraph()
    p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_sub.paragraph_format.space_before = Pt(0)
    p_sub.paragraph_format.space_after = Pt(2.0)
    format_run(
        p_sub.add_run("Full-Stack Web Developer  |  HTML, CSS, Firebase & AI-Assisted Stack"),
        size_pt=9.8,
        bold=True,
        color_rgb=(0x25, 0x63, 0xEB),
    )

    p_contact = doc.add_paragraph()
    p_contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_contact.paragraph_format.space_before = Pt(0)
    p_contact.paragraph_format.space_after = Pt(2.0)
    format_run(p_contact.add_run("Vijayapura, Karnataka  |  +91 6366052864  |  "), size_pt=9.0, color_rgb=(0x47, 0x55, 0x69))
    add_hyperlink(p_contact, "mailto:rajashekhar.exe@gmail.com", "rajashekhar.exe@gmail.com", color="1E40AF", font_size=9.0)

    p_links = doc.add_paragraph()
    p_links.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_links.paragraph_format.space_before = Pt(0)
    p_links.paragraph_format.space_after = Pt(3.5)
    format_run(p_links.add_run("LinkedIn: "), size_pt=9.0, bold=True, color_rgb=(0x33, 0x41, 0x55))
    add_hyperlink(p_links, "https://linkedin.com/in/rajashekhar-exe", "linkedin.com/in/rajashekhar-exe", color="1E40AF", font_size=9.0)
    format_run(p_links.add_run("   •   GitHub: "), size_pt=9.0, bold=True, color_rgb=(0x33, 0x41, 0x55))
    add_hyperlink(p_links, "https://github.com/rajashekharexe", "github.com/rajashekharexe", color="1E40AF", font_size=9.0)
    format_run(p_links.add_run("   •   Portfolio: "), size_pt=9.0, bold=True, color_rgb=(0x33, 0x41, 0x55))
    add_hyperlink(p_links, "https://rajashekhar.pages.dev", "rajashekhar.pages.dev", color="1E40AF", font_size=9.0)

    # 2. PROFESSIONAL SUMMARY
    add_section_heading(doc, "Professional Summary", space_before=8.5)
    p_sum = doc.add_paragraph()
    p_sum.paragraph_format.space_before = Pt(2.0)
    p_sum.paragraph_format.space_after = Pt(3.0)
    p_sum.paragraph_format.line_spacing = 1.11
    format_run(
        p_sum.add_run(
            "Final-year BCA student and full-stack web developer who turns ideas into fast, reliable products, from browser-based tools and real-time Android apps to interactive 3D websites. "
            "Comfortable handling databases, user authentication, security rules, and testing from planning to launch. "
            "Looking for a Web Development or Full-Stack Internship to build real-world products with a development team."
        ),
        size_pt=8.9,
        color_rgb=(0x1E, 0x29, 0x3B),
    )

    # 3. TECHNICAL SKILLS
    add_section_heading(doc, "Technical Skills", space_before=8.5)
    skills = [
        ("Core & Languages (Hands-on): ", "HTML5, CSS3, JavaScript (Basics), Python (Basics), SQL"),
        ("Backend & Databases (Hands-on): ", "Firebase (Firestore, Realtime Database, Auth, Hosting), MongoDB, REST APIs, Schema Design"),
        ("AI-Assisted Frameworks (Built with Antigravity): ", "React 19, Next.js 15, TypeScript, Tailwind CSS, Three.js / R3F, Capacitor (Android), WebAssembly"),
        ("Developer Tools & Testing: ", "Google Antigravity, Git, GitHub, VS Code, Cloudflare Pages, Vercel, Playwright, Vitest, Turborepo"),
    ]
    for cat, items in skills:
        p_sk = doc.add_paragraph()
        p_sk.paragraph_format.space_before = Pt(0.8)
        p_sk.paragraph_format.space_after = Pt(1.8)
        p_sk.paragraph_format.line_spacing = 1.07
        format_run(p_sk.add_run(cat), size_pt=8.85, bold=True, color_rgb=(0x0F, 0x17, 0x2A))
        format_run(p_sk.add_run(items), size_pt=8.85, color_rgb=(0x33, 0x41, 0x55))

    # 4. TECHNICAL PROJECTS (5 Shipped Projects, 2 Symmetric Crisp Bullets Each)
    add_section_heading(doc, "Technical Projects", space_before=8.5)

    add_project_block(
        doc,
        title="ExactToolkit",
        role_desc="9-Studio Privacy-First Browser Platform (450+ Tools)",
        tech_str="Next.js 15, React 19, TypeScript, Turborepo, WebAssembly, ONNX Runtime, Playwright, Cloudflare Pages",
        live_url="https://exacttoolkit.com",
        live_label="exacttoolkit.com",
        github_url=None,
        space_before=5.0,
        bullets=[
            "Architected a 9-studio Turborepo monorepo delivering 450+ zero-upload client-side tools (PDF, Image, Video, Audio, AI, Data, Dev & Finance) exported into 1,607 static routes on Cloudflare Pages using WebAssembly, Web Workers, ONNX neural matting, and Tesseract OCR.",
            "Hardened reliability across 1,301 unit tests (@repo/core-engine), 116 desktop/mobile Playwright E2E tests, and a 256-load stress benchmark eliminating a React #418 static-export hydration race, with zero horizontal overflow across 18 mobile routes.",
        ],
    )

    add_project_block(
        doc,
        title="Splitly",
        role_desc="Real-Time Group Expense Tracker (Web + Android APK) · 1st Prize, INVICTUS 2026-27",
        tech_str="React 19, TypeScript, Firebase Realtime Database & Auth, Capacitor 9 (APK), Tailwind CSS, Vitest, Cloudflare Pages",
        live_url="https://splitlyy.pages.dev",
        live_label="splitlyy.pages.dev",
        github_url="https://github.com/rajashekharexe/Splitwise",
        bullets=[
            "Reverse-engineered Splitwise and shipped Splitly across Web and Capacitor Android APK, featuring 6-character invite-code live Firebase RTDB group sync, in-group chat, voting polls, and multi-currency live FX.",
            "Implemented an integer-paise Largest-Remainder engine across 5 split modes, debt simplification, on-device Tesseract.js receipt OCR, and scannable UPI QR (upi://pay) settlements backed by 11/11 Vitest money-math tests.",
        ],
    )

    add_project_block(
        doc,
        title="KAD Multiplier (Soil Multiplier)",
        role_desc="Full-Stack Agricultural E-Commerce Platform",
        tech_str="Firebase (Firestore, Authentication), React, HTML5, CSS3, Tailwind CSS",
        live_url="https://kadmultiplier.in",
        live_label="kadmultiplier.in",
        github_url=None,
        bullets=[
            "Architected Firestore schemas, fine-grained security rules, and customer checkout flows for a live e-commerce storefront.",
            "Configured real-time Cloud Firestore snapshot listeners and Firebase Authentication to synchronize catalogs, inventory, and orders without manual page reloads.",
        ],
    )

    add_project_block(
        doc,
        title="Apex",
        role_desc="3D AI-Powered Career Planning Platform",
        tech_str="Google Antigravity, React Three Fiber, TypeScript, LLM APIs (Gemini/OpenAI), GSAP",
        live_url="https://apex-nine-zeta.vercel.app",
        live_label="Live Demo",
        github_url="https://github.com/rajashekharexe/Apex",
        bullets=[
            "Designed the end-to-end architecture for a 3D career roadmap platform generating adaptive 30-day curriculums via LLM APIs while tuning R3F geometry instancing for locked 60 FPS performance.",
            "Debugged asynchronous LLM streaming responses and state synchronization across multi-step views, resolving UI latency and race conditions across 50+ iteration cycles.",
        ],
    )

    add_project_block(
        doc,
        title="Developer Portfolio",
        role_desc="3D Interactive Web Application",
        tech_str="Google Antigravity, React, TypeScript, Three.js, Vite, Framer Motion, Cloudflare Pages",
        live_url="https://rajashekhar.pages.dev",
        live_label="rajashekhar.pages.dev",
        github_url="https://github.com/rajashekharexe/Rajashekhar_Portfolio",
        bullets=[
            "Designed and deployed a personal portfolio featuring interactive WebGL particle systems, 3D lanyard physics, canvas shaders, and an interactive command-line terminal emulator.",
            "Achieved 95+ Google Lighthouse scores via route code-splitting, asset compression, and Framer Motion spring physics.",
        ],
    )

    # 5. ACHIEVEMENTS & AWARDS
    add_section_heading(doc, "Achievements & Awards", space_before=8.5)

    add_achievement_block(
        doc,
        title="1st Prize (Winner) - INVICTUS 2026-27 (Reverse Engineering)",
        org_date="Dept. of CSE, BLDEA CET Vijayapura  |  Dec 2026",
        detail="Built and deployed Splitly (Web + Android APK) live during a national-level reverse-engineering challenge with RTDB sync and UPI QR.",
        space_before=4.0,
    )
    add_achievement_block(
        doc,
        title="2nd Place (Runner-Up) - IEEE GAMEATHON",
        org_date="IEEE Student Branch, BLDEA CET Vijayapura  |  Sep 2026",
        detail="Engineered an interactive game prototype under timed hackathon constraints; recognized for gameplay mechanics and execution.",
        space_before=4.0,
    )
    add_achievement_block(
        doc,
        title="4th Place (out of 69 Teams) - IEEE AI Arena 2.0 (Inception)",
        org_date="IEEE Student Branch, BLDEA CET Vijayapura  |  Mar 2026",
        detail="Designed and deployed an AI educational web app under strict timed constraints; placed top 6% on architecture and UX.",
        space_before=4.0,
    )

    # 6. EDUCATION & CERTIFICATIONS
    add_section_heading(doc, "Education & Certifications", space_before=8.5)

    p_edu = doc.add_paragraph()
    p_edu.paragraph_format.space_before = Pt(3.5)
    p_edu.paragraph_format.space_after = Pt(0.6)
    p_edu.paragraph_format.line_spacing = 1.05
    format_run(p_edu.add_run("Bachelor of Computer Applications (BCA)  |  "), size_pt=8.95, bold=True, color_rgb=(0x0F, 0x17, 0x2A))
    format_run(p_edu.add_run("A S Patil College of Commerce (Autonomous), Vijayapura  |  Expected 2027"), size_pt=8.75, color_rgb=(0x47, 0x55, 0x69))
    add_bullet(
        doc,
        "Full-Stack Development (REST APIs, Web Security), NoSQL (MongoDB), Data Structures, Software Engineering (SDLC)",
        lead_bold="Relevant Coursework: ",
        space_after=2.5,
        size_pt=8.7,
    )

    p_ms = doc.add_paragraph()
    p_ms.paragraph_format.space_before = Pt(3.5)
    p_ms.paragraph_format.space_after = Pt(0.6)
    p_ms.paragraph_format.line_spacing = 1.05
    format_run(p_ms.add_run("Microsoft Certified: Azure AI Apps and Agents Developer Associate  |  "), size_pt=8.95, bold=True, color_rgb=(0x0F, 0x17, 0x2A))
    format_run(p_ms.add_run("Microsoft  |  Sep 2026"), size_pt=8.75, color_rgb=(0x47, 0x55, 0x69))

    p_ms_sub = doc.add_paragraph()
    p_ms_sub.paragraph_format.left_indent = Inches(0.18)
    p_ms_sub.paragraph_format.first_line_indent = Inches(-0.11)
    p_ms_sub.paragraph_format.space_before = Pt(0.8)
    p_ms_sub.paragraph_format.space_after = Pt(0.8)
    p_ms_sub.paragraph_format.line_spacing = 1.08
    format_run(p_ms_sub.add_run("•  "), size_pt=8.4, bold=True, color_rgb=(0x25, 0x63, 0xEB))
    format_run(p_ms_sub.add_run("Credential ID: "), size_pt=8.7, bold=True, color_rgb=(0x33, 0x41, 0x55))
    format_run(p_ms_sub.add_run("BDA7BFE0C929AE66  |  "), size_pt=8.7, color_rgb=(0x1E, 0x29, 0x3B))
    add_hyperlink(
        p_ms_sub,
        "https://learn.microsoft.com/api/credentials/share/en-us/RajashekharAmarappagol-6514/BDA7BFE0C929AE66?sharingId=112F97B25E58038C",
        "Verify on Microsoft Learn",
        color="1D4ED8",
        underline=True,
        font_size=8.7,
        bold=True,
    )
    format_run(p_ms_sub.add_run("  |  AI/ML Training: Digital Dreams Institute"), size_pt=8.7, color_rgb=(0x47, 0x55, 0x69))

    doc.save(output_docx)
    print(f"Saved DOCX: {output_docx}")


def export_pdf_and_preview(docx_path: str, pdf_paths: list[str], preview_path: str) -> None:
    word = None
    wdoc = None
    try:
        word = win32com.client.Dispatch("Word.Application")
        word.Visible = False
        word.DisplayAlerts = 0
        wdoc = word.Documents.Open(os.path.abspath(docx_path))
        for p in pdf_paths:
            wdoc.SaveAs(os.path.abspath(p), FileFormat=17)
            print(f"Exported PDF: {p}")
    finally:
        if wdoc:
            try:
                wdoc.Close(SaveChanges=False)
            except Exception:
                pass
        if word:
            try:
                word.Quit()
            except Exception:
                pass

    pdf = pymupdf.open(pdf_paths[0])
    pages = len(pdf)
    page = pdf[0]
    blocks = page.get_text("blocks")
    max_y = max(b[3] for b in blocks)
    bot_gap = page.rect.height - max_y
    links = page.get_links()
    print(f"Page count: {pages} | Page height: {page.rect.height:.1f}pt | Max Y: {max_y:.1f}pt | Bottom gap: {bot_gap:.1f}pt ({bot_gap/72:.2f} in) | Links: {len(links)}")
    pix = page.get_pixmap(dpi=150)
    pix.save(preview_path)
    pdf.close()
    print(f"Saved preview PNG: {preview_path}")


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "test"
    if mode == "final":
        build_resume(DOCX_OUT)
        export_pdf_and_preview(DOCX_OUT, [PDF_OUT, PORTFOLIO_PDF_OUT], PREVIEW_OUT)
    else:
        test_docx = r"C:\Users\Rajashekhar\Downloads\test_latest_resume.docx"
        test_pdf = r"C:\Users\Rajashekhar\Downloads\test_latest_resume.pdf"
        test_png = r"C:\Users\Rajashekhar\Downloads\test_latest_resume.png"
        build_resume(test_docx)
        export_pdf_and_preview(test_docx, [test_pdf], test_png)
