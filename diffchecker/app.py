from flask import Flask, render_template, request, jsonify
import difflib
import re

app = Flask(__name__)

# ---------- HOME ----------
@app.route('/')
def index():
    return render_template('index.html')


# ---------- COMPARE (MAIN LOGIC) ----------
@app.route('/compare', methods=['POST'])
def compare():
    text1 = request.form.get('text1', '').strip()
    text2 = request.form.get('text2', '').strip()

    # if both empty
    if not text1 and not text2:
        return jsonify({"status": "error", "message": "Please enter both texts!"})
    # if same
    if text1 == text2:
        return jsonify({"status": "same"})

    # Split texts into words (not lines)
    words1 = re.findall(r'\S+|\n', text1)
    words2 = re.findall(r'\S+|\n', text2)

    # Use difflib.SequenceMatcher for word-level diff
    matcher = difflib.SequenceMatcher(None, words1, words2)

    result1, result2 = "", ""

    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        w1 = " ".join(words1[i1:i2])
        w2 = " ".join(words2[j1:j2])

        if tag == 'equal':
            result1 += f"<span class='same'>{w1} </span>"
            result2 += f"<span class='same'>{w2} </span>"

        elif tag == 'replace':
            result1 += f"<span class='changed'>{w1} </span>"
            result2 += f"<span class='changed'>{w2} </span>"

        elif tag == 'delete':
            result1 += f"<span class='removed'>{w1} </span>"

        elif tag == 'insert':
            result2 += f"<span class='added'>{w2} </span>"

    return jsonify({
        "status": "success",
        "original_html": result1,
        "modified_html": result2
    })


# ---------- RUN ----------
if __name__ == '__main__':
    app.run(debug=True)
