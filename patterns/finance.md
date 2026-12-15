# Finance and tax

## IBAN without spaces

```
^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$
```

- **Error message:** Enter the IBAN without spaces
- **Accepts:** `DE89370400440532013000`, `NO9386011117947`, `GB29NWBK60161331926819`
- **Refuses:** `DE89 3704 0044 0532 0130 00`, `de89370400440532013000`, `89370400440532013000`
- **Where it helps:** Supplier and refund requests.
- **Note:** Checks the form, not the check digits.

## German IBAN, with or without spaces

```
^DE[0-9]{2}( ?[0-9]{4}){4} ?[0-9]{2}$
```

- **Error message:** Enter a German IBAN: DE and 20 digits
- **Accepts:** `DE89370400440532013000`, `DE89 3704 0044 0532 0130 00`, `DE00 0000 0000 0000 0000 00`
- **Refuses:** `DE8937040044053201300`, `AT611904300234573201`, `DE89-3704-0044-0532-0130-00`
- **Where it helps:** Supplier forms in Germany.
- **Note:** The third example is accepted although no such account exists: a pattern cannot check the digits.

## BIC or SWIFT code

```
^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$
```

- **Error message:** Enter a BIC with 8 or 11 characters
- **Accepts:** `COBADEFF`, `COBADEFFXXX`, `DEUTDEDB110`
- **Refuses:** `COBADE`, `COBADEFFXX`, `cobadeff`
- **Where it helps:** Payment details next to an IBAN.
- **Note:** Accepts the short and the long form.

## EU VAT number

```
^(AT|BE|BG|CY|CZ|DE|DK|EE|EL|ES|FI|FR|HR|HU|IE|IT|LT|LU|LV|MT|NL|PL|PT|RO|SE|SI|SK|XI)[A-Z0-9+*]{2,12}$
```

- **Error message:** Enter the VAT number with its country code, for example DE123456789
- **Accepts:** `DE123456789`, `ATU12345678`, `NL123456789B01`, `FRXX123456789`
- **Refuses:** `123456789`, `GB123456789`, `DE 123456789`
- **Where it helps:** Supplier onboarding.
- **Note:** A broad check by country code. XI is Northern Ireland, EL is Greece. Use VIES to check that the number exists.

## German VAT number

```
^DE[0-9]{9}$
```

- **Error message:** Enter DE and 9 digits
- **Accepts:** `DE123456789`, `DE000000001`, `DE999999999`
- **Refuses:** `DE12345678`, `123456789`, `de123456789`
- **Where it helps:** Invoices and suppliers in Germany.
- **Note:** Form only.

## Amount with two decimals

```
^[0-9]{1,9}\.[0-9]{2}$
```

- **Error message:** Enter an amount such as 1250.00
- **Accepts:** `0.99`, `1250.00`, `999999999.00`
- **Refuses:** `1250`, `1,250.00`, `1250,00`, `-5.00`
- **Where it helps:** Amounts that are copied into an accounting system.
- **Note:** For a comma as the decimal sign replace `\.` with `,`.

---

Need the check on every screen, in the portal and in bulk edit? [RegEx Custom Fields](https://github.com/MOY-Apps/moy-apps-catalog/blob/main/apps/regex-custom-fields.md) by MOY Apps adds Jira fields that take these patterns.
