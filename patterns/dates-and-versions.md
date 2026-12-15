# Dates and versions

## Date as YYYY-MM-DD

```
^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$
```

- **Error message:** Use the format 2026-12-31
- **Accepts:** `2026-12-31`, `2027-01-01`, `2026-02-29`
- **Refuses:** `31.12.2026`, `2026-13-01`, `2026-1-1`, `2026-12-32`
- **Where it helps:** Text that another system exports or imports.
- **Note:** The third example passes although 2026 is not a leap year. Use a date field if you can.

## Date as DD.MM.YYYY

```
^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.[0-9]{4}$
```

- **Error message:** Use the format 31.12.2026
- **Accepts:** `31.12.2026`, `01.01.2027`, `15.06.2026`
- **Refuses:** `2026-12-31`, `1.1.2027`, `31.13.2026`
- **Where it helps:** Forms in German.
- **Note:** Does not know how many days a month has.

## Time, 24 hours

```
^([01][0-9]|2[0-3]):[0-5][0-9]$
```

- **Error message:** Use the format 14:30
- **Accepts:** `14:30`, `00:00`, `23:59`
- **Refuses:** `24:00`, `2:30`, `14:60`, `2:30 PM`
- **Where it helps:** Maintenance windows.
- **Note:** Two digits for the hour.

## Quarter such as 2026-Q4

```
^20[0-9]{2}-Q[1-4]$
```

- **Error message:** Use the format 2026-Q4
- **Accepts:** `2026-Q4`, `2027-Q1`, `2030-Q3`
- **Refuses:** `Q4 2026`, `2026-Q5`, `2026-q4`
- **Where it helps:** Planning and budget fields.
- **Note:** Sorts correctly as text.

## Version number such as 2.14.0

```
^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)(-[0-9A-Za-z.-]+)?$
```

- **Error message:** Use the format 2.14.0
- **Accepts:** `2.14.0`, `0.1.0`, `3.0.0-beta.1`
- **Refuses:** `2.14`, `v2.14.0`, `02.14.0`
- **Where it helps:** Bug reports that name the affected version.
- **Note:** Covers the main part and a pre-release label of semantic versioning.

---

Need the check on every screen, in the portal and in bulk edit? [RegEx Custom Fields](https://github.com/MOY-Apps/moy-apps-catalog/blob/main/apps/regex-custom-fields.md) by MOY Apps adds Jira fields that take these patterns.
