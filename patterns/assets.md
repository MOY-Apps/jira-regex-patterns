# Assets and devices

## Asset tag such as LT-1015

```
^(LT|PH|MN|SV)-[0-9]{4,6}$
```

- **Error message:** Use the tag from the sticker, for example LT-1015
- **Accepts:** `LT-1015`, `PH-000123`, `SV-99999`
- **Refuses:** `LT1015`, `lt-1015`, `XX-1015`, `LT-101`
- **Where it helps:** Repair requests and stocktaking.
- **Note:** Replace the prefixes with your device types.

## Serial number, general

```
^[A-Z0-9][A-Z0-9-]{4,24}$
```

- **Error message:** Enter 5 to 25 capital letters, digits or hyphens
- **Accepts:** `C02ZX9LMQ6`, `DL7X4K92`, `SN-0987-6543`
- **Refuses:** `abc12`, `A1`, `-12345`, `DL7X 4K92`
- **Where it helps:** One field for devices from several vendors.
- **Note:** Vendors use different formats, so this only keeps out spaces and stray characters.

## Dell service tag

```
^[A-Z0-9]{7}$
```

- **Error message:** Enter the 7 characters of the service tag
- **Accepts:** `7X4K92A`, `ABC1234`, `1234567`
- **Refuses:** `7X4K92`, `7X4K92AB`, `7x4k92a`
- **Where it helps:** Warranty requests.
- **Note:** Seven capital letters or digits.

## IMEI with 15 digits

```
^[0-9]{15}$
```

- **Error message:** Enter the 15 digits of the IMEI. Dial *#06# to see it
- **Accepts:** `490154203237518`, `356938035643809`, `000000000000000`
- **Refuses:** `49015420323751`, `49-015420-323751-8`, `4901542032375189`
- **Where it helps:** Company phones and tablets.
- **Note:** Does not check the last digit.

## MAC address

```
^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$
```

- **Error message:** Use the format 00:1A:2B:3C:4D:5E
- **Accepts:** `00:1A:2B:3C:4D:5E`, `00-1a-2b-3c-4d-5e`, `FF:FF:FF:FF:FF:FF`
- **Refuses:** `001A2B3C4D5E`, `00:1A:2B:3C:4D`, `00:1G:2B:3C:4D:5E`
- **Where it helps:** Network access and device registration.
- **Note:** Accepts colons and hyphens.

## Computer name such as OSN-LT-0042

```
^[A-Z]{3}-(LT|PC|SV)-[0-9]{4}$
```

- **Error message:** Use site, type and number, for example OSN-LT-0042
- **Accepts:** `OSN-LT-0042`, `BER-PC-1200`, `MUC-SV-0001`
- **Refuses:** `OSN-LT-42`, `osn-lt-0042`, `OSNA-LT-0042`, `OSN_LT_0042`
- **Where it helps:** Server and client names.
- **Note:** Change the parts to your naming rule.

## Rack position such as R12-U07

```
^R[0-9]{2}-U([0-3][0-9]|4[0-8])$
```

- **Error message:** Use rack and height unit, for example R12-U07
- **Accepts:** `R12-U07`, `R01-U42`, `R99-U48`
- **Refuses:** `R12-U49`, `R1-U07`, `R12U07`
- **Where it helps:** Data centre requests.
- **Note:** Height units up to 48. U00 is also accepted.

---

Need the check on every screen, in the portal and in bulk edit? [RegEx Custom Fields](https://github.com/MOY-Apps/moy-apps-catalog/blob/main/apps/regex-custom-fields.md) by MOY Apps adds Jira fields that take these patterns.
