const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Log incoming requests
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Serve assets from parent directory folders
const parentDir = path.join(__dirname, '..');
app.use('/fonts.googleapis.com', express.static(path.join(parentDir, 'fonts.googleapis.com')));
app.use('/fonts.gstatic.com', express.static(path.join(parentDir, 'fonts.gstatic.com')));
app.use('/assets.emergent.sh', express.static(path.join(parentDir, 'assets.emergent.sh')));
app.use('/us.i.posthog.com', express.static(path.join(parentDir, 'us.i.posthog.com')));
app.use('/us-assets.i.posthog.com', express.static(path.join(parentDir, 'us-assets.i.posthog.com')));
app.use('/static.cloudflareinsights.com', express.static(path.join(parentDir, 'static.cloudflareinsights.com')));

// Serve root directory files (static/js/bundle.js, favicon.ico, etc.)
app.use(express.static(__dirname));

// ==========================================
// MOCK BACKEND API ENDPOINTS
// ==========================================

// GET /api/auth/me
app.get('/api/auth/me', (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
        return res.json({
            id: "user_123",
            email: "admin@fifa.org",
            name: "FIFA Administrator",
            role: "admin"
        });
    }
    return res.status(401).json({ error: "Unauthorized" });
});

// POST /api/auth/login
app.post('/api/auth/login', (req, res) => {
    const { email } = req.body;
    return res.json({
        token: "mock-jwt-token-123456",
        user: {
            id: "user_123",
            email: email || "admin@fifa.org",
            name: "FIFA Administrator",
            role: "admin"
        }
    });
});

// POST /api/auth/register
app.post('/api/auth/register', (req, res) => {
    const { email } = req.body;
    return res.json({
        token: "mock-jwt-token-123456",
        user: {
            id: "user_123",
            email: email || "admin@fifa.org",
            name: "FIFA Administrator",
            role: "admin"
        }
    });
});

// POST /api/auth/logout
app.post('/api/auth/logout', (req, res) => {
    return res.json({ success: true });
});

// GET /api/accessibility/routes
app.get('/api/accessibility/routes', (req, res) => {
    return res.json({
        features: [
            { id: "feat_1", type: "wheelchair", name: "Step-free Gate A Access", status: "active", wait_min: 5 },
            { id: "feat_2", type: "sensory", name: "Quiet Zone (Level 2)", status: "open", wait_min: 0 },
            { id: "feat_3", type: "quiet", name: "Sensory Room (South Gate)", status: "active", wait_min: 2 },
            { id: "feat_4", type: "medical", name: "First Aid Center B", status: "ready", wait_min: 0 }
        ]
    });
});

// GET /api/crowd/heatmap
app.get('/api/crowd/heatmap', (req, res) => {
    return res.json({
        zones: [
            { zone: "Zone A (North Gate)", density: 85, level: "critical", wait_min: 35 },
            { zone: "Zone B (West Gate)", density: 65, level: "high", wait_min: 20 },
            { zone: "Zone C (South Gate)", density: 45, level: "moderate", wait_min: 10 },
            { zone: "Zone D (East Gate)", density: 25, level: "normal", wait_min: 5 },
            { zone: "Zone E (Concourse 1)", density: 50, level: "moderate", wait_min: 8 },
            { zone: "Zone F (Concourse 2)", density: 70, level: "high", wait_min: 15 }
        ]
    });
});

// GET /api/alerts
app.get('/api/alerts', (req, res) => {
    return res.json({
        alerts: [
            { id: "alert_1", level: "critical", eta_min: 15, title: "Gate B Turnstile Malfunction", zone: "Zone B (West Gate)" },
            { id: "alert_2", level: "warning", eta_min: 5, title: "Heavy Congestion Warning", zone: "Zone A (North Gate)" },
            { id: "alert_3", level: "info", eta_min: 10, title: "Shuttle Route 3 Delay", zone: "Transit Hub" }
        ]
    });
});

// GET /api/sustainability/stats
app.get('/api/sustainability/stats', (req, res) => {
    return res.json({
        kpis: {
            recycled_kg: 12450,
            co2_saved_kg: 8320,
            water_saved_l: 95000,
            renewable_pct: 84
        }
    });
});

// GET /api/matches
app.get('/api/matches', (req, res) => {
    return res.json([
        { home: "BRA", away: "ARG", date: "LIVE 78'" },
        { home: "USA", away: "MEX", date: "Jun 15" },
        { home: "ENG", away: "FRA", date: "Jun 20" },
        { home: "ESP", away: "GER", date: "Jun 22" }
    ]);
});

// GET /api/stadiums
app.get('/api/stadiums', (req, res) => {
    return res.json([
        { id: "stadium_1", name: "Lusail Stadium", city: "Lusail", capacity: 80000, matches: 10 },
        { id: "stadium_2", name: "Al Bayt Stadium", city: "Al Khor", capacity: 68895, matches: 9 },
        { id: "stadium_3", name: "Khalifa International Stadium", city: "Al Rayyan", capacity: 45857, matches: 8 },
        { id: "stadium_4", name: "Education City Stadium", city: "Al Rayyan", capacity: 44667, matches: 8 }
    ]);
});

// GET /api/crowd/prediction
app.get('/api/crowd/prediction', (req, res) => {
    return res.json({
        series: [
            { hour: "10:00", predicted: 42000, actual: 40000 },
            { hour: "11:00", predicted: 48000, actual: 46500 },
            { hour: "12:00", predicted: 55000, actual: 56000 },
            { hour: "13:00", predicted: 62000, actual: 60500 },
            { hour: "14:00", predicted: 70000, actual: 72000 },
            { hour: "15:00", predicted: 78000, actual: 78450 }
        ]
    });
});

// POST /api/chat/stream
app.post('/api/chat/stream', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const msg = req.body.message || '';
    console.log(`AI Chat stream query: ${msg}`);

    let responseText = `Hello! I am your FIFA World Cup Concierge. You asked: "${msg}". How can I help you navigate the stadiums, view accessibility routes, check the heatmaps, or review our sustainability metrics today?`;

    const lowerMsg = msg.toLowerCase();
    if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
        responseText = "Hello there! Welcome to the World Cup Nexus. I am here to assist you with any questions regarding schedule, stadium accessibility, crowds, sustainability, or ticketing. How can I help you today?";
    } else if (lowerMsg.includes('accessibility') || lowerMsg.includes('route') || lowerMsg.includes('wheelchair')) {
        responseText = "You can view accessibility routes from the dedicated Accessibility tab. Currently, Step-free Gate A Access is active with only a 5-minute wait time, and Sensory Rooms are available at the South Gate. All stadiums offer step-free access and dedicated wheelchair spaces.";
    } else if (lowerMsg.includes('crowd') || lowerMsg.includes('heatmap') || lowerMsg.includes('density') || lowerMsg.includes('zone')) {
        responseText = "Our live crowd heatmap shows real-time density in and around the stadium. Zone A (North Gate) is currently experiencing critical density with a 35-minute wait time, while Zone D (East Gate) is normal with only a 5-minute wait time. Consider using the East Gate for faster entry.";
    } else if (lowerMsg.includes('sustainability') || lowerMsg.includes('eco') || lowerMsg.includes('green') || lowerMsg.includes('recycle')) {
        responseText = "We are proud to report that 84% of our energy is sourced from green solar arrays, and we have recycled 12,450 kg of waste collected so far! You can track live carbon offsets and water conservation metrics in the Sustainability Dashboard.";
    } else if (lowerMsg.includes('match') || lowerMsg.includes('score') || lowerMsg.includes('game') || lowerMsg.includes('live')) {
        responseText = "Currently, Brazil is playing Argentina. The score is 2 - 1 in the 78th minute. You can check the Matches ticker at the top of the dashboard for live updates on other groups and schedules.";
    }

    const words = responseText.split(' ');
    let index = 0;

    const interval = setInterval(() => {
        if (index < words.length) {
            const word = words[index] + (index === words.length - 1 ? '' : ' ');
            res.write(`data: ${JSON.stringify({ delta: word })}\n\n`);
            index++;
        } else {
            clearInterval(interval);
            res.end();
        }
    }, 40);
});

// ==========================================
// SPA ROUTING FALLBACK
// ==========================================
app.get('*', (req, res) => {
    // Avoid redirecting static assets requests to HTML
    if (req.url.match(/\.(js|css|png|jpg|jpeg|gif|ico|svg|woff2|woff|ttf|html)$/)) {
        return res.status(404).send('Not Found');
    }
    res.sendFile(path.join(__dirname, 'login.html'));
});

app.listen(PORT, () => {
    console.log(`World Cup Nexus server running locally on http://localhost:${PORT}`);
});
