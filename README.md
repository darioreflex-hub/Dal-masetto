# DAL MASETTO Delivery App 🍕

Web App moderna de delivery para "Dal Masetto", Pizzería & Cafetería. Permite a los clientes armar pedidos y enviarlos por WhatsApp, y cuenta con un panel de administración para gestionar productos y precios.

## 🚀 Cómo Iniciar

1.  **Instalar dependencias**:
    ```bash
    npm install
    ```

2.  **Iniciar servidor de desarrollo**:
    ```bash
    npm run dev
    ```

3.  **Abrir**: Visita [http://localhost:3000](http://localhost:3000)

## 🔐 Panel de Admin

- URL: [http://localhost:3000/admin](http://localhost:3000/admin)
- Contraseña por defecto: `admin123`

Desde aquí podrás editar productos, precios, categorías y horarios.

## 📊 Conexión con Google Sheets (Base de Datos)

Actualmente la app corre con **Datos de Prueba (Mock)**. Para conectar tu Google Sheet real:

1.  **Crear Hoja de Cálculo**:
    - Crea una hoja nueva en Google Sheets.
    - Copia el ID de la URL (la cadena larga entre `/d/` y `/edit`).

2.  **Google Cloud Service Account**:
    - Ve a [Google Cloud Console](https://console.cloud.google.com/).
    - Crea un proyecto y habilita la **Google Sheets API**.
    - Crea una **Service Account** y descarga el JSON de credenciales.
    - **Importante**: Comparte tu hoja de cálculo (Share) con el email de la Service Account (ej: `dal-masetto-bot@...iam.gserviceaccount.com`) y dale permisos de **Editor**.

3.  **Configurar Variables de Entorno**:
    - Renombra `.env.example` (si existe) o crea un archivo `.env.local` en la raíz.
    - Agrega lo siguiente:

    ```env
    # Credenciales de Google (del JSON descargado)
    GOOGLE_SERVICE_ACCOUNT_EMAIL="tu-service-account@...com"
    GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
    GOOGLE_SHEET_ID="tu-sheet-id"

    # Password de Admin
    ADMIN_PASSWORD="admin123"
    ```

4.  **Desactivar Mock**:
    - Ve a `lib/dataService.ts`.
    - Cambia `const USE_MOCK = true;` a `false`.

## 📱 Funcionalidades

- **Catálogo**: Pizzas, Empanadas, Cafetería, etc.
- **Carrito**: Persistente, notas de pedido.
- **Checkout**: Validación de horarios de apertura.
- **WhatsApp**: Generación automática de mensaje detallado.
- **Admin**: Gestión de productos, activo/inactivo, precios.

## 🛠 Tecnologías

- **Next.js 14** (App Router)
- **Tailwind CSS** (Estilos)
- **Lucide React** (Iconos)
- **Google Spreadsheet** (Base de datos)
