import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="max-w-4xl mx-auto p-8">
    <h1 class="text-4xl font-bold text-center mb-8 text-blue-600">
      🚀 Bienvenido a tu Proyecto Vite + JavaScript + Tailwind CSS
    </h1>
    
    <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 class="text-2xl font-semibold mb-4 text-gray-800">
        📚 Dos Formas de Programar
      </h2>
      
      <div class="space-y-6">
        <!-- Opción 1 -->
        <div class="border-l-4 border-green-500 pl-4">
          <h3 class="text-xl font-semibold text-green-600 mb-2">
            1️⃣ Método Tradicional: HTML + JS Separados
          </h3>
          <p class="text-gray-700 mb-2">
            Crea tu estructura HTML en archivos <code class="bg-gray-100 px-2 py-1 rounded">.html</code> 
            dentro de la carpeta raíz del proyecto, y añade interactividad con archivos JavaScript 
            en la carpeta <code class="bg-gray-100 px-2 py-1 rounded">src/</code>.
          </p>
          
          <div class="bg-gray-50 p-4 rounded mt-3 mb-3">
            <p class="text-sm font-semibold text-gray-700 mb-2">📁 Estructura de archivos:</p>
            <pre class="text-xs bg-gray-800 text-green-400 p-3 rounded overflow-x-auto"><code>juego-html/
├── index.html          ← HTML principal
├── pagina2.html        ← Otras páginas HTML
├── contacto.html       ← Más páginas...
├── public/             ← Imágenes, fuentes, etc.
│   ├── logo.png
│   └── avatar.jpg
└── src/
    ├── main.js         ← JavaScript principal
    ├── utilidades.js   ← Funciones auxiliares
    └── juego.js        ← Lógica del juego</code></pre>
          </div>
          
          <div class="bg-blue-50 p-3 rounded mb-2">
            <p class="text-sm font-semibold text-blue-800 mb-1">📝 En tu HTML:</p>
            <pre class="text-xs bg-white p-2 rounded border"><code>&lt;script type="module" src="/src/juego.js"&gt;&lt;/script&gt;</code></pre>
          </div>
          
          <div class="bg-amber-50 border border-amber-200 p-3 rounded mb-2">
            <p class="text-sm font-semibold text-amber-800 mb-2">📂 ¿Para qué es la carpeta <code class="bg-white px-1 rounded">public/</code>?</p>
            <p class="text-sm text-gray-700 mb-2">
              La carpeta <strong>public</strong> contiene archivos estáticos que se sirven tal cual, sin procesamiento:
            </p>
            <ul class="list-disc list-inside text-sm text-gray-700 ml-2 space-y-1">
              <li><strong>Imágenes:</strong> logos, íconos, fotos (.png, .jpg, .svg)</li>
              <li><strong>Fuentes:</strong> archivos de tipografías (.woff, .ttf)</li>
              <li><strong>Favicon:</strong> ícono del sitio web (favicon.ico)</li>
              <li><strong>Archivos públicos:</strong> PDFs, documentos, etc.</li>
            </ul>
            <p class="text-xs text-amber-700 mt-2 font-medium">
              💡 Se acceden desde la raíz: <code class="bg-white px-1 rounded">/logo.png</code> apunta a <code class="bg-white px-1 rounded">public/logo.png</code>
            </p>
          </div>
          
          <div class="bg-gray-50 p-3 rounded mt-2">
            <p class="text-sm text-gray-600">✅ Ideal para:</p>
            <ul class="list-disc list-inside text-sm text-gray-600 ml-2">
              <li>Proyectos con estructura HTML definida</li>
              <li>Sitios web tradicionales con múltiples páginas</li>
              <li>Principiantes en desarrollo web</li>
            </ul>
          </div>
        </div>
        
        <!-- Opción 2 -->
        <div class="border-l-4 border-purple-500 pl-4">
          <h3 class="text-xl font-semibold text-purple-600 mb-2">
            2️⃣ Método Moderno: Todo desde JavaScript
          </h3>
          <p class="text-gray-700 mb-2">
            Maneja el HTML completamente desde JavaScript usando módulos. 
            Crea varios archivos <code class="bg-gray-100 px-2 py-1 rounded">.js</code> 
            y manipula el DOM dinámicamente.
          </p>
          <div class="bg-gray-50 p-3 rounded mt-2">
            <p class="text-sm text-gray-600">✅ Ideal para:</p>
            <ul class="list-disc list-inside text-sm text-gray-600 ml-2">
              <li>Aplicaciones web dinámicas (SPAs)</li>
              <li>Proyectos modulares y escalables</li>
              <li>Desarrollo con componentes reutilizables</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    
    <div class="bg-blue-50 border border-blue-200 rounded-lg p-6">
      <h3 class="text-lg font-semibold text-blue-800 mb-3">
        💡 Ejemplo de Método 2 (este archivo)
      </h3>
      <p class="text-gray-700 mb-2">
        Este <code class="bg-white px-2 py-1 rounded border">main.js</code> está generando 
        todo el HTML que estás viendo usando <code class="bg-white px-2 py-1 rounded border">innerHTML</code>.
      </p>
      <p class="text-gray-600 text-sm">
        Puedes importar módulos, crear funciones, y construir tu aplicación de forma modular.
      </p>
    </div>
    
    <div class="text-center mt-8">
      <a href="/otra.html" 
         class="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
        🔗 Otra Página
      </a>
    </div>
    
    <div class="text-center mt-8">
      <p class="text-gray-500 text-sm">
        🎨 Estilizado con <strong>Tailwind CSS v4</strong> | ⚡ Powered by Vite
      </p>
    </div>
  </div>
`
