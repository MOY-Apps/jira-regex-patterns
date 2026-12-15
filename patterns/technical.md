# Technical values

## IPv4 address

```
^((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])$
```

- **Error message:** Enter an IP address, for example 192.168.1.10
- **Accepts:** `192.168.1.10`, `0.0.0.0`, `255.255.255.255`
- **Refuses:** `256.1.1.1`, `192.168.1`, `192.168.01.10`, `192.168.1.10/24`
- **Where it helps:** Firewall and server requests.
- **Note:** Each part goes up to 255.

## IPv4 network such as 10.0.0.0/16

```
^((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])/(3[0-2]|[12]?[0-9])$
```

- **Error message:** Enter a network, for example 10.0.0.0/16
- **Accepts:** `10.0.0.0/16`, `192.168.1.0/24`, `0.0.0.0/0`
- **Refuses:** `10.0.0.0`, `10.0.0.0/33`, `10.0.0/16`
- **Where it helps:** Firewall rules.
- **Note:** The mask goes up to 32.

## Web address with https

```
^https://[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+(:[0-9]{1,5})?(/[^ ]*)?$
```

- **Error message:** Enter a full address that starts with https://
- **Accepts:** `https://example.com`, `https://shop.example.com/cart?id=5`, `https://example.com:8443/login`
- **Refuses:** `http://example.com`, `example.com`, `https://example`, `https://example.com/my page`
- **Where it helps:** Bug reports and access requests.
- **Note:** To accept http as well, write `https?`.

## Hex colour

```
^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$
```

- **Error message:** Use the format #1868DB
- **Accepts:** `#1868DB`, `#fff`, `#00A3BF`
- **Refuses:** `1868DB`, `#1868D`, `#GGGGGG`
- **Where it helps:** Design and brand requests.
- **Note:** Accepts three and six digits.

---

Need the check on every screen, in the portal and in bulk edit? [RegEx Custom Fields](https://github.com/MOY-Apps/moy-apps-catalog/blob/main/apps/regex-custom-fields.md) by MOY Apps adds Jira fields that take these patterns.
