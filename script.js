// Map recommendations logic
const mapRecommendations = {
    "18-25_sim_espiritualidade_sim_amor_nao_energetica": {
        name: "Mapa Despertar da Essência",
        emoji: "✨",
        description: "Uma leitura energética perfeita para você nesta fase de transformação. Exploraremos seus chakras, bloqueios energéticos e as possibilidades de amor e conexão espiritual que aguardam você."
    },
    "26-35_sim_numerologia_talvez_trabalho_pouco_numerologica": {
        name: "Mapa Numerológico da Essência",
        emoji: "🔮",
        description: "Sua missão de vida e talentos naturais serão revelados através da numerologia. Perfeito para esta fase de desenvolvimento profissional e autoconhecimento."
    },
    "36-50_sim_cabalistica_sim_espiritualidade_sim_cabalistica": {
        name: "Mapa Numerológico Cabalístico",
        emoji: "💜",
        description: "Uma leitura profunda que conecta letras, números e significados espirituais. Ideal para uma jornada de desenvolvimento interior e compreensão do seu propósito."
    },
    "50+_talvez_relacionamento_sim_amor_sim_relacional": {
        name: "Mapa das Almas Gêmeas",
        emoji: "❤️",
        description: "Compreenda melhor suas relações através de uma análise simbólica. Perfeito para explorar conexões e afinidades nesta fase da vida."
    },
    "default_prosperity": {
        name: "Mapa da Prosperidade",
        emoji: "💰",
        description: "Uma leitura voltada à sua relação com dinheiro, trabalho e merecimento. Desbloqueie possibilidades de crescimento financeiro e bem-estar material."
    },
    "default_general": {
        name: "Matriz do Destino",
        emoji: "💞",
        description: "Uma representação gráfica e interpretativa dos números da sua data de nascimento, explorando diferentes áreas da vida, incluindo amor, família, trabalho e talentos."
    }
};

// Get recommendation based on answers
function getRecommendation(formData) {
    const { age, transition, curiosity, relacionamento, area, numerologia, reading } = formData;
    
    // Try specific combination first
    const key1 = `${age}_${transition}_${curiosity}_${relacionamento}_${area}_${numerologia}_${reading}`;
    if (mapRecommendations[key1]) {
        return mapRecommendations[key1];
    }
    
    // Try partial matches
    if (reading === "numerologica") {
        return mapRecommendations["26-35_sim_numerologia_talvez_trabalho_pouco_numerologica"];
    }
    
    if (reading === "cabalistica") {
        return mapRecommendations["36-50_sim_cabalistica_sim_espiritualidade_sim_cabalistica"];
    }
    
    if (reading === "relacional" || area === "amor") {
        return mapRecommendations["50+_talvez_relacionamento_sim_amor_sim_relacional"];
    }
    
    if (reading === "energetica") {
        return mapRecommendations["18-25_sim_espiritualidade_sim_amor_nao_energetica"];
    }
    
    if (reading === "prosperity" || area === "prosperity") {
        return mapRecommendations["default_prosperity"];
    }
    
    // Default
    return mapRecommendations["default_general"];
}

// Form submission handler
document.getElementById('mapForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Collect form data
    const formData = {
        age: document.querySelector('select[name="age"]').value,
        transition: document.querySelector('input[name="transition"]:checked')?.value || '',
        curiosity: document.querySelector('select[name="curiosity"]').value,
        relacionamento: document.querySelector('input[name="relacionamento"]:checked')?.value || '',
        area: document.querySelector('select[name="area"]').value,
        numerologia: document.querySelector('input[name="numerologia"]:checked')?.value || '',
        reading: document.querySelector('select[name="reading"]').value
    };
    
    // Get recommendation
    const recommendation = getRecommendation(formData);
    
    // Display result
    const resultSection = document.getElementById('resultSection');
    const resultContent = document.getElementById('resultContent');
    
    resultContent.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 3em; margin-bottom: 15px;">${recommendation.emoji}</div>
            <h3>${recommendation.name}</h3>
            <p>${recommendation.description}</p>
        </div>
    `;
    
    resultSection.style.display = 'block';
    
    // Scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// WhatsApp button handler
document.getElementById('whatsappBtn').addEventListener('click', function() {
    const message = encodeURIComponent(
        'Olá Rochana! 💜\n\nAcabei de fazer o teste de mapas no seu site e gostaria de saber mais sobre a leitura recomendada. Podemos agendar uma sessão?\n\nObrigado!'
    );
    window.open(`https://wa.me/5549933801448?text=${message}`, '_blank');
});

// All maps data for display
const allMaps = [
    {
        emoji: "✨",
        name: "Mapa Despertar da Essência",
        description: "Uma leitura energética e espiritual que aborda a aura, os sete chakras, possíveis bloqueios energéticos e áreas que merecem atenção, como amor, família, trabalho e vida pessoal. Inclui sugestões de meditações e práticas de equilíbrio."
    },
    {
        emoji: "🔮",
        name: "Mapa Numerológico da Essência",
        description: "Uma análise baseada no nome completo e na data de nascimento, explorando características pessoais, talentos, desafios, missão de vida, ciclos e caminhos de desenvolvimento."
    },
    {
        emoji: "💜",
        name: "Mapa Numerológico Cabalístico",
        description: "Uma leitura numerológica baseada nas correspondências entre letras e números, trazendo reflexões sobre essência, personalidade, motivação interior, aprendizados, relacionamentos e prosperidade."
    },
    {
        emoji: "❤️",
        name: "Mapa das Almas Gêmeas",
        description: "Uma análise simbólica da conexão entre duas pessoas, utilizando nomes e datas de nascimento. Explora afinidades, diferenças, desafios, aprendizados e possibilidades de crescimento na relação."
    },
    {
        emoji: "💞",
        name: "Matriz do Destino",
        description: "Uma representação gráfica e interpretativa dos números relacionados à data de nascimento, explorando diferentes áreas da vida, como amor, família, trabalho, prosperidade, talentos e desafios."
    },
    {
        emoji: "💰",
        name: "Mapa da Prosperidade",
        description: "Uma leitura voltada à relação com dinheiro, trabalho, merecimento e desenvolvimento pessoal, trazendo reflexões sobre hábitos, crenças e possibilidades de organização e crescimento."
    },
    {
        emoji: "🌿",
        name: "Mapa Energético e Espiritual",
        description: "Uma leitura simbólica da energia pessoal, com reflexões sobre equilíbrio emocional, espiritualidade, proteção energética, relações e práticas para fortalecer o bem-estar."
    }
];

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});