@echo off
chcp 65001 >nul
echo Iniciando Frontend...

cd frontend

echo Configurando variáveis de ambiente...
set HOST=0.0.0.0
set PORT=3000

echo Instalando dependências...
npm install

echo Iniciando servidor React...
npm start

pause