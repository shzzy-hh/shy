@echo off
chcp 65001 >nul
"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p554366 -h 127.0.0.1 -P 3307 --protocol=tcp < "%~dp001_schema.sql"
"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p554366 -h 127.0.0.1 -P 3307 --protocol=tcp < "%~dp002_seed.sql"
echo Done.
