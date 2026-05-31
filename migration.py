import sqlite3 # Using sqlite3 for local processing, target SQL is PostgreSQL
import json

# Raw OCR data from PDF pages 1-3
ocr_data = """
1 3188361838 AKRAM gali no.14 3500 5000
2 3452737902 AL-JANNAT WELFARE 4500 3500
3 ''' RIYAZ gali no.4 2000 4500
4 3191677388 MEEDO USTAAD 5000 2000
5 3022867440 SAJID GEO CLUB 2500 2500
6 3154952585 MAZHAR THALLAY WALA 13500 13500
7 3130253667 ARIF S-AREA 3000 3000
8 3118047938 ASHIQ WATER TANKER 18000 18000
9 IR IRFAN NAVY WALA 5500 5500
10 3002675874 ARIF PnT 10000 10000
11 3238255484 ASAD ELECTRICION 5000 5000
12 3181188710 UMAR BALOCH 5000 5000
13 ' SHEHANSHAH 1500 1500
14 3442504743 QARI QUBAH MASJID 3500 3500
15 3462077223 IRFAN POLICE WALA 4000 4000
16 3140277272 FAIZAN MURGI WALA 1500 1500
17 3122045534 gali no.6 4500 4500
18 3118442665 RAVI BANGASH gali 4500 4500
19 '' ISHAQ K SAMNY LADIES gali no.35 4500 4500
20 ' GHOUS PAK HOTEL K SATH 4500 4500
21 '' QARI MEHBOOB 4000 4000
22 3271325399 WELDING WALI GALI AMAA 7000 7000
23 '' MUNEER MASIH 4000 4000
24 3111277792 RASHID D.C OFFICE 3000 3000
25 3332457839 SAEED QURESHI 3000 3000
26 3313683317 SOLAR WALY CHACHA 3000 3000
27 '' NISAR gali no.4 5000 5000
28 ' ACHU CYLNCER WALA 6600 6600
29 3333555355 JAMEEL S-AREA 0 0
30 ''' QARI SAHAB 5000 5000
31 '' ASAD gali no.23 5000 5000
32 '' ABDULLAH FAIZI gali no.9 2000 2000
33 '' WAHAB PANI WALA 700 700
34 3022318721 SAKHI BHAI BAZAR WALY 4000 4000
35 3432001394 ASIF JHON gali no.25 5000 5000
36 ' SAJID gali no.8 5000 5000
37 314218205 MOOSA gali no.15 1000 1000
38 '' ZEESHAN ROBBAN gali no.13 5000 5000
39 '' JAMEEL S-AREA 5000 5000
40 '' BUTT BUILDING WALA 15750 15750
41 '' ABRO KA LARKO 2000 2000
42 '' MUNEER BHATTI gali no.5 4000 4000
43 '' MUEEZ S-AREA 500 500
44 '' AKMAL SAHAB HEAD COUNSTABLE 4500 4500
45 '' MUNEER ALI MECHANIC gali 9000 9000
46 '' JALAAL WALI GALI KAMRAN 4500 4500
47 BUDHA SUZUKI WALA 3000 3000
48 '' SAMI BHAI WELDING 0 0
49 3171039864 gali no.24 5000 5000
50 3009251490 UMAR FRIENDS BIRYANI 7000 7000
51 ' WAHAB PANI WALA 4300 4300
52 '' GHULAM ALI gali no.4 2500 2500
53 '' LADIES PPP 18500 18500
54 3208718491 NISAR HARDWARE 12300 12300
55 3112940623 DR.ADNAN 11000 11000
56 3132092592 MUNEER BHAI PnT 5000 5000
57 ''' ATIF JALAAL WALI GALI 4500 4500
58 3036392280 ASLAM BHAI gali no.10 32500 32500
59 '' FARAASAT BHAI PnT 0 0
60 3009227856 SAMSON KHOKHAR 24,500 24500
61 3222961505 ARSHAD gali no.11 11000 11000
62 '' SHUMAILA CHRISTIAN 10000 10000
63 '' PATRAS KHOKHAR 9000 9000
64 '' AKHTAR PATHAN 51000 51000
65 '' DHOBI SAMNAY WALA 4000 4000
66 '' KHALID DOODH WALA 3500 3500
67 '' SALEEM MOBILE PIPE FACTORY 9500 9500
68 '' SAEED PATHAN 31500 31500
69 '' SAFDAR gali no.2 4500 4500
70 3233336916 PnT B-5 AIJAZ BHAI 20000 20000
71 3453294651 IMRAN gali no.25 4500 4500
72 3113846810 AMEEN CHURCH CHRISTIAN ABADI 6000 6000
73 3082411820 USMAN FILTER WALA 6000 6000
74 '' LADIES gali no.13 9500 9500
75 3002740858 ABDUL SATTAR ABRO 21000 21000
76 '' TANVEER BRABAR WALA GHAR 4500 4500
77 3069167771 PADRI JACKOB 5000 5000
78 '' SHAIR WALI BUILDING SUNNY BHAI 4500 4500
79 3442924160 JABIN ASLAM PANI WALI GALI 5000 5000
80 '' AZHAR TOWER WALI GALI 8600 8600
81 '' SAJID KA BHAI gali no.8 5000 5000
82 '' SALEEM MAMU WALA HOTEL 3500 3500
83 3132478842 ARSHAD BHAI NIMKO WALA 5000 5000
"""

def clean_phone(phone):
    phone = phone.strip()
    if phone in ['11', '111', 'IR', '', "'", "''", "'''"] or not any(char.isdigit() for char in phone):
        return None
    # Remove any non-numeric formatting if present (though OCR looks clean)
    return ''.join(filter(str.isdigit, phone))

def parse_records(raw_text):
    records = []
    lines = [line.strip() for line in raw_text.strip().split('\n') if line.strip()]
    for line in lines:
        parts = line.split()
        if not parts:
            continue
        
        # Format: S.NO [NUMBER] ADDRESS... [AMOUNT] [BALANCE]
        s_no = parts[0]
        
        # Check if the second part is likely a phone number or a special indicator
        second_part = parts[1]
        
        # If second part is numeric or one of the special codes
        if second_part.isdigit() or second_part in ['IR', "'", "''", "'''"]:
            phone = clean_phone(second_part)
            # Find the balance (last or second last numeric value)
            # The last element is usually the TOTAL BALANCE
            try:
                balance_str = parts[-1].replace(',', '')
                current_balance = float(balance_str)
                # The address is everything between phone and balance/amount
                # Some lines have "TOTAL AMOUNT" and "BALANCE" columns too.
                # In the OCR, the last number is usually the balance.
                address = " ".join(parts[2:-2]) if len(parts) > 4 else " ".join(parts[2:-1])
            except:
                current_balance = 0.0
                address = " ".join(parts[2:])
        else:
            # S.NO is followed directly by ADDRESS (Phone is missing)
            phone = None
            try:
                balance_str = parts[-1].replace(',', '')
                current_balance = float(balance_str)
                address = " ".join(parts[1:-1])
            except:
                current_balance = 0.0
                address = " ".join(parts[1:])
        
        records.append({
            'name_address': address,
            'phone': phone,
            'current_balance': current_balance
        })
    return records

def migrate():
    records = parse_records(ocr_data)
    print(f"Parsed {len(records)} records.")
    
    # Generate SQL Insert statements for PostgreSQL
    sql_statements = []
    for rec in records:
        phone_val = f"'{rec['phone']}'" if rec['phone'] else "NULL"
        name_val = rec['name_address'].replace("'", "''")
        stmt = f"INSERT INTO customers (name_address, phone, current_balance) VALUES ('{name_val}', {phone_val}, {rec['current_balance']}) ON CONFLICT (phone) DO UPDATE SET current_balance = EXCLUDED.current_balance;"
        sql_statements.append(stmt)
    
    with open('insert_data.sql', 'w') as f:
        f.write("\n".join(sql_statements))
    
    # Dry run summary
    print("\nSample Parsed Records (First 5):")
    for rec in records[:5]:
        print(rec)

if __name__ == "__main__":
    migrate()
