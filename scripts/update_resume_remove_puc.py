import docx
import win32com.client
import os
import pymupdf

doc_path = r"C:\Users\Rajashekhar\Downloads\Rajashekhar_Amarappagol_Resume.docx"
pdf_path = r"C:\Users\Rajashekhar\Downloads\Rajashekhar_Amarappagol_Resume.pdf"
portfolio_pdf = r"c:\Projects\premium-portfolio\public\resume.pdf"
preview_path = r"C:\Users\Rajashekhar\Downloads\resume_preview.png"

# 1. Load document
doc = docx.Document(doc_path)

# 2. Remove PUC CS marks entry from Achievements & Awards
for p in list(doc.paragraphs):
    if "Academic Distinction" in p.text or "Secured 95/100" in p.text:
        p._element.getparent().remove(p._element)

# 3. Optimize heading spacing for balanced, aesthetic single-page layout
headings = [
    "PROFESSIONAL SUMMARY",
    "TECHNICAL SKILLS",
    "TECHNICAL PROJECTS",
    "ACHIEVEMENTS & AWARDS",
    "EDUCATION & CERTIFICATIONS"
]
for p in doc.paragraphs:
    if p.text in headings:
        p.paragraph_format.space_before = docx.shared.Pt(11.0)
        p.paragraph_format.space_after = docx.shared.Pt(3.0)

# Save DOCX
doc.save(doc_path)
print("Updated and saved DOCX successfully.")

# 4. Convert to PDF using Microsoft Word with robust cleanup
word = None
wdoc = None
try:
    word = win32com.client.Dispatch("Word.Application")
    word.Visible = False
    word.DisplayAlerts = 0
    wdoc = word.Documents.Open(os.path.abspath(doc_path))
    wdoc.SaveAs(os.path.abspath(pdf_path), FileFormat=17)
    wdoc.SaveAs(os.path.abspath(portfolio_pdf), FileFormat=17)
    print("Exported PDF to Downloads and public/resume.pdf successfully.")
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

# 5. Verify page count & generate high-res preview
pdf = pymupdf.open(pdf_path)
page_count = len(pdf)
print(f"Verified Page Count: {page_count} page(s)")
assert page_count == 1, f"Expected 1 page, got {page_count}"

page = pdf[0]
pix = page.get_pixmap(dpi=150)
pix.save(preview_path)
pdf.close()
print(f"Saved high-res preview to {preview_path}")

# 6. Clean up temporary test files
temp_files = [
    r"C:\Users\Rajashekhar\Downloads\test_remove_puc.docx",
    r"C:\Users\Rajashekhar\Downloads\test_remove_puc.pdf",
    r"C:\Users\Rajashekhar\Downloads\test_remove_puc.png",
    r"C:\Users\Rajashekhar\Downloads\test_spacing_balanced.docx",
    r"C:\Users\Rajashekhar\Downloads\test_spacing_balanced.pdf",
    r"C:\Users\Rajashekhar\Downloads\test_spacing_balanced.png",
    r"C:\Users\Rajashekhar\Downloads\test_edu_puc.docx",
    r"C:\Users\Rajashekhar\Downloads\test_edu_puc.pdf"
]
for tf in temp_files:
    if os.path.exists(tf):
        try:
            os.remove(tf)
        except Exception:
            pass

print("All tasks completed successfully!")
