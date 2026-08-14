from pypdf import PdfReader


def extract_text_from_file(file):

    filename = file.filename.lower()

    # TXT file
    if filename.endswith(".txt"):
        content = file.file.read()
        return content.decode("utf-8")

    # PDF file
    if filename.endswith(".pdf"):
        reader = PdfReader(file.file)

        text = ""

        for page in reader.pages:
            page_text = page.extract_text()

            if page_text:
                text += page_text + "\n"

        return text

    raise ValueError(
        "Only PDF and TXT files are supported."
    )