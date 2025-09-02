@echo off
chcp 65001 >nul
echo Iniciando CRM Licenciamento Ambiental...

echo.
echo 1. Verificando Docker...
docker --version >nul 2>&1
if errorlevel 1 (
    echo ERRO: Docker nao encontrado. Instale o Docker Desktop.
    pause
    exit /b 1
)

echo 2. Iniciando banco de dados...
docker-compose up -d
if errorlevel 1 (
    echo ERRO: Falha ao iniciar banco. Verifique se Docker Desktop esta rodando.
    pause
    exit /b 1
)

echo.
echo 3. Aguardando banco inicializar...
ping 127.0.0.1 -n 11 >nul

echo.
echo 4. Iniciando backend...
start "Backend" cmd /k "cd backend && npm install && npm run dev"

echo.
echo 5. Aguardando backend inicializar...
ping 127.0.0.1 -n 6 >nul

echo.
echo 6. Iniciando frontend...
start "Frontend" cmd /k "cd frontend && npm install && set HOST=0.0.0.0&& npm start"

echo.
echo Sistema iniciado!
echo.
echo === ACESSO LOCAL ===
echo Frontend: http://192.168.18.160:3000
echo Backend:  http://192.168.18.160:3001
echo.
echo === ACESSO LOCALHOST ===
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:3001
echo.
echo Credenciais de teste:
echo Email: admin@crm.com
echo Senha: admin123
echo.
echo Pressione qualquer tecla para sair...
pause >nul