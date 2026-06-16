document.addEventListener('DOMContentLoaded', () => {
    const productsGrid = document.getElementById('productsGrid');
    const productTemplate = document.getElementById('productTemplate');
    const categoryPills = document.querySelectorAll('.pill');
    const searchInput = document.getElementById('searchInput');

    let allProducts = [];
    let currentCategory = 'todos';
    let currentSearch = '';

    // Função para formatar moeda
    const formatCurrency = (value) => {
        if (value === null || value === undefined) return 'Indisponível';
        return `A partir de R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };

    // Renderizar produtos no grid
    const renderProducts = (products) => {
        productsGrid.innerHTML = '';

        if (products.length === 0) {
            productsGrid.innerHTML = '<p style="grid-column: 1/-1; color: var(--text-muted); text-align: center; padding: 40px;">Nenhum equipamento encontrado.</p>';
            return;
        }

        products.forEach(product => {
            const clone = productTemplate.content.cloneNode(true);

            // Imagem
            const imgEl = clone.querySelector('.product-image');
            const noImgEl = clone.querySelector('.no-image-placeholder');
            if (product.imagemUrl) {
                imgEl.src = product.imagemUrl;
                imgEl.alt = product.nome;
            } else {
                imgEl.classList.add('hidden');
                noImgEl.classList.remove('hidden');
            }

            // Prime badge
            const primeBadge = clone.querySelector('.badge-prime');
            if (product.temPrime) {
                primeBadge.classList.remove('hidden');
            }

            // Tags
            clone.querySelector('.tag-level').textContent = `NÍVEL ${product.nivel}`;
            clone.querySelector('.tag-category').textContent = product.categoria.toUpperCase();

            // Textos
            clone.querySelector('.product-title').textContent = product.nome;
            clone.querySelector('.product-vendor span').textContent = product.vendedor || '-';
            clone.querySelector('.product-price').textContent = formatCurrency(product.precoAtual);

            // Botão Ver Ofertas e Disponibilidade
            const btn = clone.querySelector('.btn-offers');
            const card = clone.querySelector('.product-card');
            
            const isAvailable = product.emEstoque && product.precoAtual !== null;

            if (isAvailable && product.linkAfiliado) {
                btn.href = product.linkAfiliado;
                
                // Tornar o card inteiro clicável
                card.style.cursor = 'pointer';
                card.addEventListener('click', (e) => {
                    // Prevenir clique duplo caso clique exatamente no botão
                    if (e.target.closest('.btn-offers')) {
                        e.preventDefault();
                    }
                    window.open(product.linkAfiliado, '_blank');
                });
            } else {
                card.classList.add('unavailable');
                btn.href = '#';
                btn.addEventListener('click', (e) => e.preventDefault());
                btn.classList.add('disabled');
                
                // Mudar texto do botão e remover ícone SVG para itens indisponíveis
                btn.innerHTML = 'Indisponível';
            }

            productsGrid.appendChild(clone);
        });
    };

    // Aplicar filtros (categoria e busca)
    const applyFilters = () => {
        let filtered = allProducts;

        if (currentCategory !== 'todos') {
            filtered = filtered.filter(p => p.categoria.toLowerCase() === currentCategory);
        }

        if (currentSearch) {
            const searchLower = currentSearch.toLowerCase();
            filtered = filtered.filter(p => 
                p.nome.toLowerCase().includes(searchLower) || 
                p.descricao.toLowerCase().includes(searchLower)
            );
        }

        renderProducts(filtered);
    };

    // Eventos dos filtros de categoria (Pills)
    categoryPills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            categoryPills.forEach(p => p.classList.remove('active'));
            const clickedPill = e.target;
            clickedPill.classList.add('active');
            
            currentCategory = clickedPill.dataset.category;
            applyFilters();
        });
    });

    // Evento de busca
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        applyFilters();
    });

    // Carregar dados
    fetch('catalogo.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao carregar o arquivo JSON');
            }
            return response.json();
        })
        .then(data => {
            allProducts = data;
            renderProducts(allProducts);
        })
        .catch(error => {
            console.error('Erro:', error);
            productsGrid.innerHTML = '<p style="grid-column: 1/-1; color: red; text-align: center;">Erro ao carregar os produtos. Verifique se o arquivo catalogo.json está presente.</p>';
        });
});
