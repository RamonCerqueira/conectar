# Evidência 01-vps-estado

Comando somente leitura; execução em 17/11/2026.

```sh
date -u; cd /root/conectar && git rev-parse HEAD; node -v; pnpm -v; pm2 list; ss -lntp; systemctl is-enabled pm2-root certbot.timer nginx postgresql redis-server; ufw status; certbot certificates 2>/dev/null
```

Exit code: 0

```text
Tue Nov 17 09:26:57 PM UTC 2026
4dd7b45b775c0bb43344df5517e547fc4f8f4369
v20.18.0
9.14.4
┌────┬──────────────────────────────┬─────────────┬─────────┬─────────┬──────────┬────────┬──────┬───────────┬──────────┬──────────┬──────────┬──────────┐
│ id │ name                         │ namespace   │ version │ mode    │ pid      │ uptime │ ↺    │ status    │ cpu      │ mem      │ user     │ watching │
├────┼──────────────────────────────┼─────────────┼─────────┼─────────┼──────────┼────────┼──────┼───────────┼──────────┼──────────┼──────────┼──────────┤
│ 1  │ conectar-ai-service          │ default     │ N/A     │ fork    │ 42730    │ 8m     │ 1    │ online    │ 0%       │ 53.0mb   │ root     │ disabled │
│ 0  │ conectar-backend             │ default     │ 0.1.0   │ fork    │ 42336    │ 11m    │ 1    │ online    │ 0%       │ 127.0mb  │ root     │ disabled │
│ 3  │ conectar-frontend            │ default     │ 15.5.19 │ fork    │ 42433    │ 10m    │ 0    │ online    │ 0%       │ 182.4mb  │ root     │ disabled │
│ 4  │ conectar-landingpage         │ default     │ 15.5.19 │ fork    │ 42434    │ 10m    │ 0    │ online    │ 0%       │ 170.3mb  │ root     │ disabled │
│ 2  │ conectar-whatsapp-service    │ default     │ N/A     │ fork    │ 41402    │ 13m    │ 0    │ online    │ 0%       │ 70.6mb   │ root     │ disabled │
└────┴──────────────────────────────┴─────────────┴─────────┴─────────┴──────────┴────────┴──────┴───────────┴──────────┴──────────┴──────────┴──────────┘
host metrics | cpu: 2.7% | ram usage: 9.5% | eth0: ⇓ 0.001mb/s ⇑ 0.003mb/s | disk: ⇓ 0.008mb/s ⇑ 0.024mb/s
State  Recv-Q Send-Q Local Address:Port  Peer Address:PortProcess                                                                                                                              
LISTEN 0      511        127.0.0.1:6379       0.0.0.0:*    users:(("redis-server",pid=27072,fd=8))                                                                                             
LISTEN 0      511        127.0.0.1:8003       0.0.0.0:*    users:(("node",pid=42730,fd=19))                                                                                                    
LISTEN 0      511        127.0.0.1:8002       0.0.0.0:*    users:(("node",pid=41402,fd=19))                                                                                                    
LISTEN 0      10         127.0.0.1:40353      0.0.0.0:*    users:(("chrome",pid=41419,fd=71))                                                                                                  
LISTEN 0      511        127.0.0.1:5101       0.0.0.0:*    users:(("node /root/cone",pid=42336,fd=26))                                                                                         
LISTEN 0      4096   127.0.0.53%lo:53         0.0.0.0:*    users:(("systemd-resolve",pid=27073,fd=18))                                                                                         
LISTEN 0      200        127.0.0.1:5432       0.0.0.0:*    users:(("postgres",pid=27145,fd=6))                                                                                                 
LISTEN 0      511        127.0.0.1:5202       0.0.0.0:*    users:(("next-server (v1",pid=42433,fd=19))                                                                                         
LISTEN 0      511        127.0.0.1:5303       0.0.0.0:*    users:(("next-server (v1",pid=42434,fd=20))                                                                                         
LISTEN 0      4096      127.0.0.54:53         0.0.0.0:*    users:(("systemd-resolve",pid=27073,fd=20))                                                                                         
LISTEN 0      511          0.0.0.0:443        0.0.0.0:*    users:(("nginx",pid=43168,fd=5),("nginx",pid=43167,fd=5),("nginx",pid=43166,fd=5),("nginx",pid=43165,fd=5),("nginx",pid=27106,fd=5))
LISTEN 0      4096         0.0.0.0:22         0.0.0.0:*    users:(("sshd",pid=27051,fd=3),("systemd",pid=1,fd=197))                                                                            
LISTEN 0      511          0.0.0.0:80         0.0.0.0:*    users:(("nginx",pid=43168,fd=6),("nginx",pid=43167,fd=6),("nginx",pid=43166,fd=6),("nginx",pid=43165,fd=6),("nginx",pid=27106,fd=6))
LISTEN 0      511            [::1]:6379          [::]:*    users:(("redis-server",pid=27072,fd=9))                                                                                             
LISTEN 0      4096            [::]:22            [::]:*    users:(("sshd",pid=27051,fd=4),("systemd",pid=1,fd=198))                                                                            
enabled
enabled
enabled
enabled
enabled
Status: active

To                         Action      From
--                         ------      ----
OpenSSH                    ALLOW       Anywhere                  
80/tcp                     ALLOW       Anywhere                  
443/tcp                    ALLOW       Anywhere                  
OpenSSH (v6)               ALLOW       Anywhere (v6)             
80/tcp (v6)                ALLOW       Anywhere (v6)             
443/tcp (v6)               ALLOW       Anywhere (v6)             


- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
Found the following certs:
  Certificate Name: institutoconectar.net.br
    Serial Number: 59c35a7c8a66910c02c13bb9c9ea31aefd8
    Key Type: ECDSA
    Domains: institutoconectar.net.br api.institutoconectar.net.br app.institutoconectar.net.br www.institutoconectar.net.br
    Expiry Date: 2026-12-28 19:21:37+00:00 (VALID: 40 days)
    Certificate Path: /etc/letsencrypt/live/institutoconectar.net.br/fullchain.pem
    Private Key Path: /etc/letsencrypt/live/institutoconectar.net.br/privkey.pem
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -


```
