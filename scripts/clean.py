import csv, io, re

RAW = """01/12,TRSF E-BANKING CR,1.250.000,00 CR
02/12,BIAYA ADM,15.000,00 DB"""

rows = []
for line in RAW.strip().splitlines():
    date, desc, amt = [x.strip() for x in line.split(",", 2)]
    sign = -1 if amt.endswith("DB") else 1
    num = re.sub(r"\s*(CR|DB)$", "", amt).replace(".", "").replace(",", ".")
    rows.append({"date": date, "description": desc, "amount_idr": round(sign * float(num), 2)})

buf = io.StringIO()
w = csv.DictWriter(buf, fieldnames=["date", "description", "amount_idr"])
w.writeheader()
w.writerows(rows)
print(buf.getvalue().strip())