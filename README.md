# Regex patterns for Jira

35 tested regular expressions for Jira fields and forms: invoice and contract numbers, IBAN, asset tags, serial numbers, phone numbers, dates, versions and IP addresses. Each one comes with an error message for your users and with examples that it accepts and refuses.

Written for Jira admins and service desk teams who want clean data without fixing values by hand.

## Patterns

### Document numbers

| Value | Pattern |
| --- | --- |
| [Invoice number such as INV-000123](patterns/documents.md#invoice-number-such-as-inv-000123) | `^INV-[0-9]{6}$` |
| [Invoice number with a year](patterns/documents.md#invoice-number-with-a-year) | `^INV-20[0-9]{2}-[0-9]{4}$` |
| [Purchase order number](patterns/documents.md#purchase-order-number) | `^PO-?[0-9]{4,10}$` |
| [Contract number by department and year](patterns/documents.md#contract-number-by-department-and-year) | `^(HR\|IT\|FIN\|LEG)-20[0-9]{2}-[0-9]{3}$` |
| [Change number such as CHG0012345](patterns/documents.md#change-number-such-as-chg0012345) | `^CHG[0-9]{7}$` |
| [Cost centre with 4 to 6 digits](patterns/documents.md#cost-centre-with-4-to-6-digits) | `^[0-9]{4,6}$` |
| [One or several Jira keys, separated by commas](patterns/documents.md#one-or-several-jira-keys-separated-by-commas) | `^[A-Z][A-Z0-9_]+-[0-9]+(, ?[A-Z][A-Z0-9_]+-[0-9]+)*$` |

### Finance and tax

| Value | Pattern |
| --- | --- |
| [IBAN without spaces](patterns/finance.md#iban-without-spaces) | `^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$` |
| [German IBAN, with or without spaces](patterns/finance.md#german-iban-with-or-without-spaces) | `^DE[0-9]{2}( ?[0-9]{4}){4} ?[0-9]{2}$` |
| [BIC or SWIFT code](patterns/finance.md#bic-or-swift-code) | `^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$` |
| [EU VAT number](patterns/finance.md#eu-vat-number) | [see the page](patterns/finance.md#eu-vat-number) |
| [German VAT number](patterns/finance.md#german-vat-number) | `^DE[0-9]{9}$` |
| [Amount with two decimals](patterns/finance.md#amount-with-two-decimals) | `^[0-9]{1,9}\.[0-9]{2}$` |

### Assets and devices

| Value | Pattern |
| --- | --- |
| [Asset tag such as LT-1015](patterns/assets.md#asset-tag-such-as-lt-1015) | `^(LT\|PH\|MN\|SV)-[0-9]{4,6}$` |
| [Serial number, general](patterns/assets.md#serial-number-general) | `^[A-Z0-9][A-Z0-9-]{4,24}$` |
| [Dell service tag](patterns/assets.md#dell-service-tag) | `^[A-Z0-9]{7}$` |
| [IMEI with 15 digits](patterns/assets.md#imei-with-15-digits) | `^[0-9]{15}$` |
| [MAC address](patterns/assets.md#mac-address) | `^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$` |
| [Computer name such as OSN-LT-0042](patterns/assets.md#computer-name-such-as-osn-lt-0042) | `^[A-Z]{3}-(LT\|PC\|SV)-[0-9]{4}$` |
| [Rack position such as R12-U07](patterns/assets.md#rack-position-such-as-r12-u07) | `^R[0-9]{2}-U([0-3][0-9]\|4[0-8])$` |

### Contacts and addresses

| Value | Pattern |
| --- | --- |
| [International phone number, digits only](patterns/contact.md#international-phone-number-digits-only) | `^\+[1-9][0-9]{7,14}$` |
| [Phone number with spaces and brackets](patterns/contact.md#phone-number-with-spaces-and-brackets) | `^\+?[0-9][0-9 ()/-]{6,20}$` |
| [Email address](patterns/contact.md#email-address) | [see the page](patterns/contact.md#email-address) |
| [Email address of one company only](patterns/contact.md#email-address-of-one-company-only) | `^[A-Za-z0-9._%+-]+@example\.com$` |
| [German postal code](patterns/contact.md#german-postal-code) | `^[0-9]{5}$` |
| [UK postcode](patterns/contact.md#uk-postcode) | `^[A-Z]{1,2}[0-9][A-Z0-9]? [0-9][A-Z]{2}$` |

### Dates and versions

| Value | Pattern |
| --- | --- |
| [Date as YYYY-MM-DD](patterns/dates-and-versions.md#date-as-yyyy-mm-dd) | `^[0-9]{4}-(0[1-9]\|1[0-2])-(0[1-9]\|[12][0-9]\|3[01])$` |
| [Date as DD.MM.YYYY](patterns/dates-and-versions.md#date-as-ddmmyyyy) | `^(0[1-9]\|[12][0-9]\|3[01])\.(0[1-9]\|1[0-2])\.[0-9]{4}$` |
| [Time, 24 hours](patterns/dates-and-versions.md#time-24-hours) | `^([01][0-9]\|2[0-3]):[0-5][0-9]$` |
| [Quarter such as 2026-Q4](patterns/dates-and-versions.md#quarter-such-as-2026-q4) | `^20[0-9]{2}-Q[1-4]$` |
| [Version number such as 2.14.0](patterns/dates-and-versions.md#version-number-such-as-2140) | [see the page](patterns/dates-and-versions.md#version-number-such-as-2140) |

### Technical values

| Value | Pattern |
| --- | --- |
| [IPv4 address](patterns/technical.md#ipv4-address) | [see the page](patterns/technical.md#ipv4-address) |
| [IPv4 network such as 10.0.0.0/16](patterns/technical.md#ipv4-network-such-as-1000016) | [see the page](patterns/technical.md#ipv4-network-such-as-1000016) |
| [Web address with https](patterns/technical.md#web-address-with-https) | [see the page](patterns/technical.md#web-address-with-https) |
| [Hex colour](patterns/technical.md#hex-colour) | `^#([0-9A-Fa-f]{6}\|[0-9A-Fa-f]{3})$` |

## Where you can use a pattern in Jira

| Place | Needs an app? | When the value is checked |
| --- | --- | --- |
| **Regular Expression Check** validator in a workflow | No | Only on that transition. Text fields, not number fields |
| **Must match pattern** on a text question in a Jira Service Management form | No | When the form is sent |
| Custom field from [RegEx Custom Fields](https://github.com/MOY-Apps/moy-apps-catalog/blob/main/apps/regex-custom-fields.md) | Yes | On the work item, in the portal, in bulk edit, through REST and in automation |

Start with the built-in options. An app is useful when the value has to stay correct after it was entered.

## How to add a pattern

1. Copy the pattern, including `^` at the start and `$` at the end. Without them, a correct part inside a wrong value can be enough.
2. Copy the error message. People fix a value faster when they see the expected format.
3. Try one good and one bad value from the list before you save.

The patterns use no flags, lookahead or backreferences, because the RE2 engine in Jira Service Management forms does not support lookaround or backreferences. Upper and lower case matter: write `[A-Za-z]` where both are fine.

## What a pattern cannot do

It checks the form of a value. It cannot tell whether an IBAN, VAT number or serial number exists, or whether the value was used before.

## Tests

All examples are in [patterns.json](patterns.json). Run `node test.mjs` to check each pattern against its examples.

## Contribute

Open an issue with the value you want to check, two correct examples and two wrong ones.

## Reuse

[CC BY 4.0](LICENSE). You may copy, translate and republish this collection, also commercially, if you name **MOY Apps** and link to [moy-apps.com](https://moy-apps.com/). Using a pattern in your own Jira needs no credit.

MOY Apps maintains this repository. We build apps for Jira, Jira Service Management and Confluence: [website](https://moy-apps.com/?utm_source=github&utm_medium=referral&utm_campaign=jira-regex-patterns), [Marketplace](https://marketplace.atlassian.com/vendors/1224764), [app catalogue](https://github.com/MOY-Apps/moy-apps-catalog). Jira is a trademark of Atlassian. This is not an official Atlassian project.
