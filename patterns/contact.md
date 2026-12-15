# Contacts and addresses

## International phone number, digits only

```
^\+[1-9][0-9]{7,14}$
```

- **Error message:** Enter the number with country code and no spaces, for example +4954112345
- **Accepts:** `+4954112345`, `+380441234567`, `+12025550123`
- **Refuses:** `054112345`, `+49 541 12345`, `+0123456789`, `004954112345`
- **Where it helps:** Numbers that an integration will dial or send messages to.
- **Note:** Follows the E.164 limit of 15 digits.

## Phone number with spaces and brackets

```
^\+?[0-9][0-9 ()/-]{6,20}$
```

- **Error message:** Enter a phone number, for example +49 541 12345
- **Accepts:** `+49 541 12345`, `0541/12345`, `0541 (123) 45-67`
- **Refuses:** `12345`, `call me`, `+49 541 12345 ext. 7`
- **Where it helps:** Contact fields in request forms.
- **Note:** Use it when people read the number and no system needs it.

## Email address

```
^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,24}$
```

- **Error message:** Enter an email address
- **Accepts:** `name@example.com`, `first.last+jira@mail.example.org`, `a@b.co`
- **Refuses:** `name@example`, `name example.com`, `name@@example.com`, `name@example.com ` (space at the end)
- **Where it helps:** Contact person outside Jira.
- **Note:** Keeps out typing mistakes. Only a message proves that the address exists.

## Email address of one company only

```
^[A-Za-z0-9._%+-]+@example\.com$
```

- **Error message:** Use your company email address
- **Accepts:** `anna@example.com`, `it.support@example.com`, `a-b@example.com`
- **Refuses:** `anna@gmail.com`, `anna@examplexcom`, `anna@mail.example.com`
- **Where it helps:** Access requests that must use a work address.
- **Note:** Replace `example\.com`. Keep the backslash before the dot.

## German postal code

```
^[0-9]{5}$
```

- **Error message:** Enter 5 digits
- **Accepts:** `49080`, `01067`, `10115`
- **Refuses:** `4908`, `490800`, `D-49080`
- **Where it helps:** Delivery addresses in Germany.
- **Note:** Keep the field a text field, so the leading zero is not lost.

## UK postcode

```
^[A-Z]{1,2}[0-9][A-Z0-9]? [0-9][A-Z]{2}$
```

- **Error message:** Enter the postcode with a space, for example SW1A 1AA
- **Accepts:** `SW1A 1AA`, `M1 1AE`, `CR2 6XH`
- **Refuses:** `SW1A1AA`, `sw1a 1aa`, `12345`
- **Where it helps:** Delivery addresses in the UK.
- **Note:** Checks the form, not whether the postcode exists.

---

Need the check on every screen, in the portal and in bulk edit? [RegEx Custom Fields](https://github.com/MOY-Apps/moy-apps-catalog/blob/main/apps/regex-custom-fields.md) by MOY Apps adds Jira fields that take these patterns.
