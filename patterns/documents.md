# Document numbers

## Invoice number such as INV-000123

```
^INV-[0-9]{6}$
```

- **Error message:** Use the format INV-000123
- **Accepts:** `INV-000123`, `INV-999999`, `INV-000001`
- **Refuses:** `inv-000123`, `INV-123`, `INV-0001234`, `INV 000123`
- **Where it helps:** Finance matches a work item to an invoice by its number.
- **Note:** Change the prefix and the number of digits.

## Invoice number with a year

```
^INV-20[0-9]{2}-[0-9]{4}$
```

- **Error message:** Use the format INV-2026-0042
- **Accepts:** `INV-2026-0042`, `INV-2025-9999`, `INV-2030-0001`
- **Refuses:** `INV-26-0042`, `INV-2026-42`, `2026-0042`
- **Where it helps:** Companies that restart invoice numbers every year.
- **Note:** Accepts the years 2000 to 2099.

## Purchase order number

```
^PO-?[0-9]{4,10}$
```

- **Error message:** Use PO and 4 to 10 digits, for example PO-2291
- **Accepts:** `PO-2291`, `PO2291`, `PO-1234567890`
- **Refuses:** `PO-12`, `po-2291`, `PO-12345678901`, `2291`
- **Where it helps:** Procurement and IT orders.
- **Note:** The hyphen is optional. Remove `?` to require it.

## Contract number by department and year

```
^(HR|IT|FIN|LEG)-20[0-9]{2}-[0-9]{3}$
```

- **Error message:** Use department, year and number, for example LEG-2026-014
- **Accepts:** `LEG-2026-014`, `IT-2025-001`, `HR-2026-999`
- **Refuses:** `MKT-2026-014`, `LEG-2026-14`, `LEG-2026-0140`
- **Where it helps:** Legal and procurement.
- **Note:** Replace the list in the brackets with your departments.

## Change number such as CHG0012345

```
^CHG[0-9]{7}$
```

- **Error message:** Use CHG and 7 digits, for example CHG0012345
- **Accepts:** `CHG0012345`, `CHG0000001`, `CHG9999999`
- **Refuses:** `CHG12345`, `chg0012345`, `CHG-0012345`
- **Where it helps:** A Jira work item has to name a change in another system.
- **Note:** Useful when another ITSM tool is the source of the number.

## Cost centre with 4 to 6 digits

```
^[0-9]{4,6}$
```

- **Error message:** Enter 4 to 6 digits
- **Accepts:** `4100`, `41001`, `410012`
- **Refuses:** `410`, `4100123`, `41-00`, `41 00`
- **Where it helps:** Purchase requests and onboarding forms.
- **Note:** For one fixed length write `{5}` instead of `{4,6}`.

## One or several Jira keys, separated by commas

```
^[A-Z][A-Z0-9_]+-[0-9]+(, ?[A-Z][A-Z0-9_]+-[0-9]+)*$
```

- **Error message:** Enter Jira keys separated by commas, for example APP-12, APP-15
- **Accepts:** `APP-12`, `APP-12, APP-15`, `IT2-7,OPS-100`
- **Refuses:** `app-12`, `APP12`, `APP-12; APP-15`, `APP-12,`
- **Where it helps:** Text fields that name related work items.
- **Note:** Checks the form only, not whether the work item exists.

---

Need the check on every screen, in the portal and in bulk edit? [RegEx Custom Fields](https://github.com/MOY-Apps/moy-apps-catalog/blob/main/apps/regex-custom-fields.md) by MOY Apps adds Jira fields that take these patterns.
