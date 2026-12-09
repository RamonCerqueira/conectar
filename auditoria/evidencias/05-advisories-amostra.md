# Advisories consultados em fonte primária

Amostra de quatro advisories da API OSV; ranges e referências. Não representa exploração comprovada.

```json
[
  {
    "id": "GHSA-36xv-jgw5-4q75",
    "summary": "@nestjs/core Improperly Neutralizes Special Elements in Output Used by a Downstream Component ('Injection')",
    "severity": [
      {
        "type": "CVSS_V3",
        "score": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:N/A:L"
      },
      {
        "type": "CVSS_V4",
        "score": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:L/VA:L/SC:N/SI:L/SA:N"
      }
    ],
    "database_specific": {
      "github_reviewed": true,
      "github_reviewed_at": "2026-04-06T17:59:51Z",
      "nvd_published_at": "2026-04-07T16:16:27Z",
      "cwe_ids": [
        "CWE-74"
      ],
      "severity": "MODERATE"
    },
    "affected": [
      {
        "package": {
          "name": "@nestjs/core",
          "ecosystem": "npm",
          "purl": "pkg:npm/%40nestjs/core"
        },
        "ranges": [
          {
            "type": "SEMVER",
            "events": [
              {
                "introduced": "0"
              },
              {
                "fixed": "11.1.18"
              }
            ]
          }
        ],
        "database_specific": {
          "last_known_affected_version_range": "<= 11.1.17",
          "source": "https://github.com/github/advisory-database/blob/main/advisories/github-reviewed/2026/04/GHSA-36xv-jgw5-4q75/GHSA-36xv-jgw5-4q75.json"
        }
      }
    ],
    "references": [
      {
        "type": "WEB",
        "url": "https://github.com/nestjs/nest/security/advisories/GHSA-36xv-jgw5-4q75"
      },
      {
        "type": "ADVISORY",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-35515"
      },
      {
        "type": "WEB",
        "url": "https://github.com/nestjs/nest/pull/16686"
      },
      {
        "type": "WEB",
        "url": "https://github.com/nestjs/nest/commit/83558ae774a990a7916141d3abe0b6548ff3a8b2"
      },
      {
        "type": "PACKAGE",
        "url": "https://github.com/nestjs/nest"
      },
      {
        "type": "WEB",
        "url": "https://github.com/nestjs/nest/releases/tag/v11.1.18"
      }
    ]
  },
  {
    "id": "GHSA-44fp-w29j-9vj5",
    "summary": "Multer vulnerable to Denial of Service via memory leaks from unclosed streams",
    "severity": [
      {
        "type": "CVSS_V3",
        "score": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H"
      }
    ],
    "database_specific": {
      "github_reviewed": true,
      "github_reviewed_at": "2025-05-19T22:04:17Z",
      "nvd_published_at": "2025-05-19T20:15:25Z",
      "cwe_ids": [
        "CWE-401"
      ],
      "severity": "HIGH"
    },
    "affected": [
      {
        "package": {
          "name": "multer",
          "ecosystem": "npm",
          "purl": "pkg:npm/multer"
        },
        "ranges": [
          {
            "type": "SEMVER",
            "events": [
              {
                "introduced": "0"
              },
              {
                "fixed": "2.0.0"
              }
            ]
          }
        ],
        "database_specific": {
          "source": "https://github.com/github/advisory-database/blob/main/advisories/github-reviewed/2025/05/GHSA-44fp-w29j-9vj5/GHSA-44fp-w29j-9vj5.json"
        }
      }
    ],
    "references": [
      {
        "type": "WEB",
        "url": "https://github.com/expressjs/multer/security/advisories/GHSA-44fp-w29j-9vj5"
      },
      {
        "type": "ADVISORY",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2025-47935"
      },
      {
        "type": "WEB",
        "url": "https://github.com/expressjs/multer/pull/1120"
      },
      {
        "type": "WEB",
        "url": "https://github.com/expressjs/multer/commit/2c8505f207d923dd8de13a9f93a4563e59933665"
      },
      {
        "type": "PACKAGE",
        "url": "https://github.com/expressjs/multer"
      }
    ]
  },
  {
    "id": "GHSA-2464-fhr4-w9xw",
    "summary": "Next.js: Unauthenticated Remote Code Execution in Image Optimization API when SVG files are used",
    "severity": [
      {
        "type": "CVSS_V4",
        "score": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H"
      }
    ],
    "database_specific": {
      "github_reviewed": true,
      "github_reviewed_at": "2026-10-22T15:52:53Z",
      "nvd_published_at": null,
      "cwe_ids": [
        "CWE-1395"
      ],
      "severity": "CRITICAL"
    },
    "affected": [
      {
        "package": {
          "name": "next",
          "ecosystem": "npm",
          "purl": "pkg:npm/next"
        },
        "ranges": [
          {
            "type": "SEMVER",
            "events": [
              {
                "introduced": "10.0.0"
              },
              {
                "fixed": "15.5.28"
              }
            ]
          }
        ],
        "database_specific": {
          "last_known_affected_version_range": "<= 15.5.27",
          "source": "https://github.com/github/advisory-database/blob/main/advisories/github-reviewed/2026/10/GHSA-2464-fhr4-w9xw/GHSA-2464-fhr4-w9xw.json"
        }
      },
      {
        "package": {
          "name": "next",
          "ecosystem": "npm",
          "purl": "pkg:npm/next"
        },
        "ranges": [
          {
            "type": "SEMVER",
            "events": [
              {
                "introduced": "16.0.0"
              },
              {
                "fixed": "16.4.1"
              }
            ]
          }
        ],
        "database_specific": {
          "last_known_affected_version_range": "<= 16.4.0",
          "source": "https://github.com/github/advisory-database/blob/main/advisories/github-reviewed/2026/10/GHSA-2464-fhr4-w9xw/GHSA-2464-fhr4-w9xw.json"
        }
      }
    ],
    "references": [
      {
        "type": "WEB",
        "url": "https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw"
      },
      {
        "type": "ADVISORY",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-96889"
      },
      {
        "type": "WEB",
        "url": "https://github.com/vercel/next.js/commit/5e3b687b5edb868b064bdc058d768a7021e7f6ad"
      },
      {
        "type": "WEB",
        "url": "https://github.com/vercel/next.js/commit/9571ec899f063df6533351bec390ccb2cc0af6a3"
      },
      {
        "type": "PACKAGE",
        "url": "https://github.com/vercel/next.js"
      },
      {
        "type": "WEB",
        "url": "https://github.com/vercel/next.js/releases/tag/v15.5.28"
      },
      {
        "type": "WEB",
        "url": "https://github.com/vercel/next.js/releases/tag/v16.4.1"
      }
    ]
  },
  {
    "id": "GHSA-3pq3-5fj3-cg6v",
    "summary": "Axios: HTTP/2 adapter bypasses configured DNS lookup and proxy controls",
    "severity": [
      {
        "type": "CVSS_V4",
        "score": "CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:N/VI:N/VA:N/SC:H/SI:H/SA:N"
      }
    ],
    "database_specific": {
      "github_reviewed": true,
      "github_reviewed_at": "2026-09-30T15:02:14Z",
      "nvd_published_at": "2026-09-28T18:17:17Z",
      "cwe_ids": [
        "CWE-918"
      ],
      "severity": "HIGH"
    },
    "affected": [
      {
        "package": {
          "name": "axios",
          "ecosystem": "npm",
          "purl": "pkg:npm/axios"
        },
        "ranges": [
          {
            "type": "SEMVER",
            "events": [
              {
                "introduced": "1.13.0"
              },
              {
                "fixed": "1.20.0"
              }
            ]
          }
        ],
        "database_specific": {
          "source": "https://github.com/github/advisory-database/blob/main/advisories/github-reviewed/2026/09/GHSA-3pq3-5fj3-cg6v/GHSA-3pq3-5fj3-cg6v.json"
        }
      }
    ],
    "references": [
      {
        "type": "WEB",
        "url": "https://github.com/axios/axios/security/advisories/GHSA-3pq3-5fj3-cg6v"
      },
      {
        "type": "ADVISORY",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-101898"
      },
      {
        "type": "WEB",
        "url": "https://github.com/axios/axios/pull/11141"
      },
      {
        "type": "WEB",
        "url": "https://github.com/axios/axios/commit/d19040bda7a8be2f82c3c6e1a5bc03917daee39a"
      },
      {
        "type": "PACKAGE",
        "url": "https://github.com/axios/axios"
      },
      {
        "type": "WEB",
        "url": "https://github.com/axios/axios/releases/tag/v1.20.0"
      }
    ]
  }
]
```
