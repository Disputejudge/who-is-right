
from app.analysis import analyze_text

def test_simple_verdict():
    text = """
A: I have the receipt and invoice numbers.
B: What about last month? You are stupid.
A: I'm sorry about last month; here's the policy clause.
"""
    r = analyze_text(text)
    assert r["verdict"]["winner"] == 'A'
