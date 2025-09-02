# BAZA — Evidencija imovine

## Pristup (SSMS)
- Server: `db26498.public.databaseasp.net,1433`
- Login:  `db26498`
- Lozinka: `sZ%59gS#aC-4`
- Baza: `db26498` (ako ne postoji, kreirati pa se prebaciti na nju)

## Izvršavanje
1. Otvoriti `01_create_schema_seed.sql`
2. Pokrenuti skriptu (F5)
3. Provjeriti tablice: Categories, Locations, Employees, Assets
4. U tablicama su već seed podaci za početno testiranje

> Napomena: skripta briše tablice ako već postoje (DROP), zatim ih ponovno kreira i puni podacima.