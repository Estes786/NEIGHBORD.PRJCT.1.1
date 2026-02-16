import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Enable CORS for frontend-backend communication
app.use('/api/*', cors())

// Serve static files from public directory using /static/* path
app.use('/static/*', serveStatic({ root: './public' }))

// API routes
app.get('/api/hello', (c) => {
  return c.json({ 
    message: 'Hello from Hyper-Local Neighborhood Agentic Platform!',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  })
})

app.get('/api/status', (c) => {
  return c.json({ 
    status: 'operational',
    services: {
      backend: 'online',
      database: 'pending_setup',
      ai: 'pending_setup'
    }
  })
})

// Default route - Home page
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>🏘️ Hyper-Local Neighborhood Platform</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    </head>
    <body class="bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen">
        <div class="max-w-6xl mx-auto px-4 py-12">
            <!-- Header -->
            <div class="text-center mb-12">
                <h1 class="text-5xl font-bold text-gray-800 mb-4">
                    <i class="fas fa-home-heart text-blue-600 mr-3"></i>
                    Hyper-Local Neighborhood Platform
                </h1>
                <p class="text-xl text-gray-600 mb-6">
                    Platform AI untuk menghubungkan tetangga dalam lingkungan perumahan/RT/RW
                </p>
                <div class="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full">
                    <i class="fas fa-circle-check"></i>
                    <span class="font-semibold">Phase 1: Foundation Setup Complete</span>
                </div>
            </div>

            <!-- Feature Cards -->
            <div class="grid md:grid-cols-3 gap-6 mb-12">
                <!-- Card 1: AI Chat -->
                <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div class="text-4xl mb-4">🤖</div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">AI Assistant</h3>
                    <p class="text-gray-600">
                        Chat dengan AI untuk mencari jasa lokal, booking tukang, dan koordinasi kegiatan
                    </p>
                </div>

                <!-- Card 2: Marketplace -->
                <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div class="text-4xl mb-4">🛒</div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">Marketplace Lokal</h3>
                    <p class="text-gray-600">
                        Temukan jasa tukang AC, laundry, catering, dan UMKM lokal terdekat
                    </p>
                </div>

                <!-- Card 3: Community -->
                <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div class="text-4xl mb-4">📢</div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">Info RT/RW</h3>
                    <p class="text-gray-600">
                        Pengumuman, jadwal kegiatan, iuran, dan informasi penting lingkungan
                    </p>
                </div>
            </div>

            <!-- Tech Stack -->
            <div class="bg-white rounded-xl shadow-lg p-8 mb-8">
                <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">
                    <i class="fas fa-layer-group mr-2"></i>
                    Technology Stack
                </h2>
                <div class="grid md:grid-cols-2 gap-6">
                    <div>
                        <h4 class="font-semibold text-gray-700 mb-3">Frontend & Backend</h4>
                        <ul class="space-y-2 text-gray-600">
                            <li><i class="fas fa-check text-green-500 mr-2"></i>Hono (TypeScript) → Cloudflare Workers</li>
                            <li><i class="fas fa-check text-green-500 mr-2"></i>TailwindCSS via CDN</li>
                            <li><i class="fas fa-check text-green-500 mr-2"></i>Cloudflare Pages (Edge Deployment)</li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="font-semibold text-gray-700 mb-3">AI & Database</h4>
                        <ul class="space-y-2 text-gray-600">
                            <li><i class="fas fa-hourglass text-yellow-500 mr-2"></i>LangGraph + CrewAI (Pending)</li>
                            <li><i class="fas fa-hourglass text-yellow-500 mr-2"></i>Supabase PostgreSQL (Pending)</li>
                            <li><i class="fas fa-hourglass text-yellow-500 mr-2"></i>Groq API (Llama 3) (Pending)</li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- API Test -->
            <div class="bg-white rounded-xl shadow-lg p-8">
                <h2 class="text-2xl font-bold text-gray-800 mb-4">
                    <i class="fas fa-flask mr-2"></i>
                    API Test
                </h2>
                <div class="flex gap-4">
                    <button 
                        onclick="testAPI('/api/hello')" 
                        class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                    >
                        Test /api/hello
                    </button>
                    <button 
                        onclick="testAPI('/api/status')" 
                        class="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-semibold"
                    >
                        Test /api/status
                    </button>
                </div>
                <pre id="apiResult" class="mt-4 bg-gray-50 p-4 rounded-lg text-sm overflow-x-auto hidden"></pre>
            </div>

            <!-- Footer -->
            <div class="text-center mt-12 text-gray-500">
                <p>Built with ❤️ for Indonesian neighborhood communities</p>
                <p class="text-sm mt-2">Version 1.0.0 | February 16, 2026</p>
            </div>
        </div>

        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        <script>
            async function testAPI(endpoint) {
                const resultEl = document.getElementById('apiResult');
                resultEl.classList.remove('hidden');
                resultEl.textContent = 'Loading...';
                
                try {
                    const response = await axios.get(endpoint);
                    resultEl.textContent = JSON.stringify(response.data, null, 2);
                    resultEl.classList.add('text-green-700');
                } catch (error) {
                    resultEl.textContent = 'Error: ' + error.message;
                    resultEl.classList.add('text-red-700');
                }
            }
        </script>
    </body>
    </html>
  `)
})

export default app
