document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('event-form');
    const toast = document.getElementById('toast');

    // Animación sutil de los labels al hacer focus
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', (e) => {
            const label = e.target.closest('.form-group') ? e.target.closest('.form-group').querySelector('label') : null;
            if (label) {
                label.style.color = 'var(--accent-color)';
            }
        });

        input.addEventListener('blur', (e) => {
            const label = e.target.closest('.form-group') ? e.target.closest('.form-group').querySelector('label') : null;
            if (label) {
                label.style.color = 'var(--text-primary)';
            }
        });
    });

    // -- LÓGICA DE CONFIGURADOR DE EVENTOS --
    const configuratorServices = [
        { id: 'cat', name: 'Servicio de Catering', desc: 'Gastronomía de vanguardia con maridaje seleccionado.', price: 45, unit: 'p.p.', icon: '🍽️' },
        { id: 'dj', name: 'Curaduría Musical', desc: 'Diseño sonoro especializado para cada fase del evento.', price: 500, unit: 'sesión', icon: '🎵' },
        { id: 'foto', name: 'Cobertura Audiovisual', desc: 'Documentación profesional con post-producción editorial.', price: 800, unit: 'jornada', icon: '📸' },
        { id: 'band', name: 'Ensamble Musical', desc: 'Interpretación en vivo por músicos de conservatorio.', price: 1200, unit: 'concierto', icon: '🎸' },
        { id: 'light', name: 'Arquitectura de Iluminación', desc: 'Diseño lumínico ambiental y técnico.', price: 350, unit: 'montaje', icon: '💡' },
        { id: 'photo', name: 'Estación de Retrato', desc: 'Set fotográfico temático con impresión instantánea.', price: 250, unit: 'servicio', icon: '🖼️' },
        { id: 'show', name: 'Performance Artística', desc: 'Espectáculos escénicos de alto impacto visual.', price: 600, unit: 'actuación', icon: '🎭' },
        { id: 'decor', name: 'Interiorismo Efímero', desc: 'Diseño floral y mobiliario de autor.', price: 400, unit: 'proyecto', icon: '🏵️' },
        { id: 'car', name: 'Logística de Traslados', desc: 'Flota de vehículos ejecutivos de alta gama.', price: 300, unit: 'trayecto', icon: '🚘' },
        { id: 'tent', name: 'Estructuras Técnicas', desc: 'Carpas de diseño para exteriores climáticamente controladas.', price: 900, unit: 'instalación', icon: '⛺' },
        { id: 'fire', name: 'Espectáculo Pirotécnico', desc: 'Diseño de fuegos artificiales de precisión.', price: 1500, unit: 'show', icon: '🎆' },
        { id: 'dance', name: 'Cuerpo de Baile', desc: 'Coreografías profesionales y animación técnica.', price: 400, unit: 'elenco', icon: '👯' }
    ];

    const internalGrid = document.getElementById('internal-services-grid');
    const externalGrid = document.getElementById('external-services-grid');
    const configTotalEl = document.getElementById('config-total');
    const configCountEl = document.getElementById('config-count');
    
    let selectedServices = new Set();
    let totalConfigPrice = 0;
    
    function renderConfigurator() {
        if(!internalGrid || !externalGrid) return;
        
        if (internalGrid.children.length === 0) {
            configuratorServices.forEach(srv => {
                const intCard = document.createElement('div');
                const intId = 'int_' + srv.id;
                intCard.className = 'service-card';
                intCard.id = 'card-' + intId;
                intCard.innerHTML = `
                    <div class="service-icon">${srv.icon}</div>
                    <h4 class="service-title">${srv.name}</h4>
                    <p class="service-desc">${srv.desc}</p>
                    <div class="service-price">${srv.price}€ <span>${srv.unit}</span></div>
                `;
                intCard.addEventListener('click', () => toggleService(intId, srv.price, srv.id, 'int'));
                internalGrid.appendChild(intCard);
                
                const extCard = document.createElement('div');
                const extId = 'ext_' + srv.id;
                const extPrice = Math.round(srv.price * 0.15);
                extCard.className = 'service-card';
                extCard.id = 'card-' + extId;
                extCard.innerHTML = `
                    <div class="service-icon">${srv.icon}</div>
                    <h4 class="service-title">${srv.name} (Externo)</h4>
                    <p class="service-desc">Uso de instalaciones para su propio proveedor de ${srv.name.toLowerCase()}.</p>
                    <div class="service-price">${extPrice}€ <span>tasa de instalación</span></div>
                    <div class="ext-provider-info" id="info-${extId}">
                        <input type="text" placeholder="Nombre del profesional/empresa" class="ext-input" onclick="event.stopPropagation()">
                        <input type="text" placeholder="Teléfono, Email o Referencia" class="ext-input" onclick="event.stopPropagation()">
                    </div>
                `;
                extCard.addEventListener('click', () => toggleService(extId, extPrice, srv.id, 'ext'));
                externalGrid.appendChild(extCard);
            });
        }
    }
    
    function toggleService(id, price, baseId, type) {
        const opposingId = (type === 'int' ? 'ext_' : 'int_') + baseId;
        const opposingCard = document.getElementById('card-' + opposingId);
        const thisCard = document.getElementById('card-' + id);
        
        if (selectedServices.has(id)) {
            selectedServices.delete(id);
            totalConfigPrice -= price;
            thisCard.classList.remove('selected');
        } else {
            if(selectedServices.has(opposingId)) {
                const srv = configuratorServices.find(s => s.id === baseId);
                const opposingPrice = type === 'int' ? Math.round(srv.price * 0.15) : srv.price;
                totalConfigPrice -= opposingPrice;
                selectedServices.delete(opposingId);
                if(opposingCard) opposingCard.classList.remove('selected');
            }
            
            selectedServices.add(id);
            totalConfigPrice += price;
            thisCard.classList.add('selected');
        }
        updateConfigSummary();
    }
    
    function updateConfigSummary() {
        if(configTotalEl && configCountEl) {
            configTotalEl.textContent = totalConfigPrice;
            configCountEl.textContent = selectedServices.size;
        }
    }
    
    renderConfigurator();

    // Manejo del formulario - Recopilación total de datos
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Recoger datos básicos
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Recopilar estados complejos
        
        // 1. Servicios Seleccionados
        data.selectedServices = Array.from(selectedServices);
        data.totalConfigPrice = totalConfigPrice;

        // 2. Mesas e Invitados
        data.tables = tableData;

        // 3. Planificador de Espacio (Canvas)
        const canvasItems = [];
        document.querySelectorAll('.placed-item').forEach(item => {
            canvasItems.push({
                type: item.classList[1],
                transform: item.style.transform,
                rotation: item.getAttribute('data-rotation')
            });
        });
        data.spaceArchitecture = canvasItems;

        // 4. Cronograma (Timeline)
        data.timeline = currentTimelineBlocks;

        // 5. Alérgenos
        data.allergens = {};
        allergensList.forEach((name, i) => {
            if(allergensData[i] > 0) data.allergens[name] = allergensData[i];
        });

        // 6. Bebidas (Recoger todos los sliders con valor > 0)
        const drinksOrder = {};
        document.querySelectorAll('.drinks-catalog-section input[type="range"]').forEach(slider => {
            if(parseInt(slider.value) > 0) {
                const idParts = slider.id.split('-');
                const catIdx = idParts[1];
                const drinkIdx = idParts[2];
                const type = idParts[3] || 'cantidad';
                const drinkName = drinksCatalog[catIdx].items[drinkIdx];
                if(!drinksOrder[drinkName]) drinksOrder[drinkName] = {};
                drinksOrder[drinkName][type] = slider.value;
            }
        });
        data.drinksOrder = drinksOrder;
        data.barraLibre = document.getElementById('barraLibre').checked;

        console.log('--- PROYECTO FINALIZADO Y SINCRONIZADO ---');
        console.log(data);

        // Mostrar animación de éxito en el botón
        const btn = document.getElementById('final-submit');
        const originalText = btn.innerHTML;
        btn.innerHTML = `<span>¡Proyecto Sincronizado!</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
        btn.style.background = 'var(--success-color)';

        // Mostrar notificación (toast)
        toast.classList.add('show');

        // Simular envío exitoso
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            toast.classList.remove('show');
            alert('El proyecto se ha sincronizado correctamente con el servidor de la finca.');
        }, 3000);
    });

    // -- LÓGICA DE GOOGLE MAPS --
    const locationInput = document.getElementById('location');
    const mapsBtn = document.getElementById('open-maps-btn');
    if (locationInput && mapsBtn) {
        mapsBtn.addEventListener('click', () => {
            const query = locationInput.value.trim();
            if (query) {
                window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`, '_blank');
            } else {
                alert('Por favor, escribe primero una ubicación o nombre de salón.');
                locationInput.focus();
            }
        });
    }

    // -- LÓGICA DEL SLIDER DE INVITADOS --
    const guestsSlider = document.getElementById('guests');
    const guestsDisplay = document.getElementById('guests-display');
    if (guestsSlider && guestsDisplay) {
        guestsSlider.addEventListener('input', (e) => {
            guestsDisplay.textContent = e.target.value;
        });
    }

    const teensSlider = document.getElementById('teens');
    const teensDisplay = document.getElementById('teens-display');
    if (teensSlider && teensDisplay) {
        teensSlider.addEventListener('input', (e) => {
            teensDisplay.textContent = e.target.value;
        });
    }

    const childrenSlider = document.getElementById('children');
    const childrenDisplay = document.getElementById('children-display');
    if (childrenSlider && childrenDisplay) {
        childrenSlider.addEventListener('input', (e) => {
            childrenDisplay.textContent = e.target.value;
        });
    }

    // -- LÓGICA DEL PLANIFICADOR DE ESPACIO --
    const canvas = document.getElementById('planner-canvas');
    const dragItems = document.querySelectorAll('.drag-item');
    const clearBtn = document.getElementById('clear-canvas');

    // Configurar elementos arrastrables desde la barra de herramientas
    dragItems.forEach(item => {
        item.addEventListener('dragstart', (e) => {
            const type = item.getAttribute('data-type');
            e.dataTransfer.setData('text/plain', type);
            e.dataTransfer.effectAllowed = 'copy';
        });
    });

    // Permitir soltar en el canvas
    canvas.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
    });

    // Manejar el soltar
    canvas.addEventListener('drop', (e) => {
        e.preventDefault();
        const type = e.dataTransfer.getData('text/plain');
        if (!type) return;

        // Crear nuevo elemento en el canvas
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        createPlacedItem(type, x, y);
    });

    // Función para crear elementos interactivos en el canvas
    function createPlacedItem(type, x, y) {
        const item = document.createElement('div');
        item.className = `placed-item ${type}`;
        item.setAttribute('data-rotation', '0');
        
        let label = '';
        if(type === 'stage') label = 'ESCENARIO';
        if(type === 'screen') label = 'PANTALLA LED';
        if(type === 'table-square') label = 'CUA';
        if(type === 'table-round') label = 'RED';
        if(type === 'table-rect') label = 'RECT';

        item.innerHTML = `
            ${label}
            <div class="item-controls">
                <button type="button" class="control-btn btn-rotate" title="Rotar 45°">↻</button>
                <button type="button" class="control-btn btn-delete" title="Eliminar">×</button>
            </div>
        `;

        canvas.appendChild(item);
        
        // Posicionar el centro del elemento en las coordenadas del cursor
        item.style.left = `${x - item.offsetWidth / 2}px`;
        item.style.top = `${y - item.offsetHeight / 2}px`;

        // Hacerlo arrastrable dentro del canvas
        let isDragging = false;
        let currentX;
        let currentY;
        let initialX;
        let initialY;
        let xOffset = x - item.offsetWidth / 2;
        let yOffset = y - item.offsetHeight / 2;

        item.addEventListener('mousedown', dragStart);
        document.addEventListener('mouseup', dragEnd);
        document.addEventListener('mousemove', drag);

        function dragStart(e) {
            if(e.target.closest('.item-controls')) return; // No arrastrar si hace clic en controles
            
            initialX = e.clientX - xOffset;
            initialY = e.clientY - yOffset;
            
            if (e.target === item || item.contains(e.target)) {
                isDragging = true;
                item.style.zIndex = '100'; // Traer al frente
            }
        }

        function dragEnd(e) {
            initialX = currentX;
            initialY = currentY;
            isDragging = false;
            item.style.zIndex = '1';
        }

        function drag(e) {
            if (isDragging) {
                e.preventDefault();
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;

                xOffset = currentX;
                yOffset = currentY;

                const rotation = item.getAttribute('data-rotation');
                item.style.transform = `translate(${currentX}px, ${currentY}px) rotate(${rotation}deg)`;
                
                // Resetear left/top a 0 para usar solo transform
                if(item.style.left !== '0px') {
                    item.style.left = '0px';
                    item.style.top = '0px';
                }
            }
        }

        // Configurar posición inicial con transform
        item.style.left = '0px';
        item.style.top = '0px';
        item.style.transform = `translate(${xOffset}px, ${yOffset}px) rotate(0deg)`;

        // Doble clic para rotar
        item.addEventListener('dblclick', (e) => {
            if(e.target.closest('.item-controls')) return;
            rotateItem(item, xOffset, yOffset);
        });

        // Controles
        const rotateBtn = item.querySelector('.btn-rotate');
        const deleteBtn = item.querySelector('.btn-delete');

        rotateBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            rotateItem(item, xOffset, yOffset);
        });
        
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            item.remove();
        });
    }

    function rotateItem(item, xOffset, yOffset) {
        let currentRotation = parseInt(item.getAttribute('data-rotation') || '0');
        currentRotation += 45; // Rotar de 45 en 45 grados
        if (currentRotation >= 360) currentRotation = 0;
        item.setAttribute('data-rotation', currentRotation);
        item.style.transform = `translate(${xOffset}px, ${yOffset}px) rotate(${currentRotation}deg)`;
    }

    // Limpiar canvas
    clearBtn.addEventListener('click', () => {
        if(confirm('¿Estás seguro de que deseas limpiar todo el plano?')) {
            const items = canvas.querySelectorAll('.placed-item');
            items.forEach(item => item.remove());
        }
    });

    // -- LÓGICA DE MESAS E INVITADOS --
    const tableSlider = document.getElementById('table-count');
    const tableDisplay = document.getElementById('table-count-display');
    const tablesGrid = document.getElementById('tables-grid');
    const modalOverlay = document.getElementById('guest-modal-overlay');
    const closeModalBtn = document.getElementById('close-modal');
    const modalTitle = document.getElementById('modal-table-title');
    const guestList = document.getElementById('guest-list');
    const addGuestForm = document.getElementById('add-guest-form');
    const newGuestInput = document.getElementById('new-guest-name');
    
    // Almacenar invitados por mesa
    const tableData = {};

    function renderTables(count) {
        tablesGrid.innerHTML = '';
        for (let i = 1; i <= count; i++) {
            if (!tableData[i]) tableData[i] = []; // Inicializar arreglo de invitados si no existe

            const card = document.createElement('div');
            card.className = 'table-card';
            card.setAttribute('draggable', 'true');
            card.innerHTML = `
                <div class="table-number">#${i}</div>
                <div class="guest-count" id="guest-count-${i}">${tableData[i].length} Invitados</div>
            `;
            
            // Abrir modal
            card.addEventListener('click', () => openModal(i));
            
            // Lógica para arrastrar toda la mesa (mover todos los invitados)
            card.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', i);
                e.dataTransfer.effectAllowed = 'move';
                setTimeout(() => card.style.opacity = '0.5', 0);
            });

            card.addEventListener('dragend', () => {
                card.style.opacity = '1';
            });

            card.addEventListener('dragover', (e) => {
                e.preventDefault();
                card.style.transform = 'scale(1.05)';
                card.style.boxShadow = '0 0 15px var(--accent-color)';
            });

            card.addEventListener('dragleave', () => {
                card.style.transform = '';
                card.style.boxShadow = '';
            });

            card.addEventListener('drop', (e) => {
                e.preventDefault();
                card.style.transform = '';
                card.style.boxShadow = '';
                const sourceTable = parseInt(e.dataTransfer.getData('text/plain'));
                const targetTable = i;

                if(sourceTable && sourceTable !== targetTable) {
                    const guestsToMove = tableData[sourceTable] || [];
                    if (guestsToMove.length > 0) {
                        if(confirm(`¿Mover TODOS los invitados de la Celda #${sourceTable} a la Celda #${targetTable}?`)) {
                            if(!tableData[targetTable]) tableData[targetTable] = [];
                            tableData[targetTable] = tableData[targetTable].concat(guestsToMove);
                            tableData[sourceTable] = []; // Limpiar origen

                            updateGuestCount(sourceTable);
                            updateGuestCount(targetTable);
                        }
                    }
                }
            });

            tablesGrid.appendChild(card);
        }
    }

    // Inicializar cuadrícula de mesas
    if(tableSlider) {
        renderTables(tableSlider.value);

        // Evento del slider
        tableSlider.addEventListener('input', (e) => {
            const count = e.target.value;
            tableDisplay.textContent = count;
            renderTables(count);
        });
    }

    // Lógica del Modal
    let currentTable = null;

    function openModal(tableNumber) {
        currentTable = tableNumber;
        modalTitle.textContent = `Celda / Mesa #${tableNumber}`;
        renderGuestList();
        modalOverlay.classList.add('active');
        setTimeout(() => newGuestInput.focus(), 100);
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        currentTable = null;
    }

    if(closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    if(modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
    }

    function renderGuestList() {
        guestList.innerHTML = '';
        const guests = tableData[currentTable] || [];
        
        if (guests.length === 0) {
            guestList.innerHTML = '<p style="color: var(--text-secondary); font-size: 0.9rem; text-align: center; padding: 1.5rem 0;">No hay invitados asignados aún.</p>';
            return;
        }

        guests.forEach((guest, index) => {
            const item = document.createElement('div');
            item.className = 'guest-item';
            
            // Construir opciones para el select (mesas activas excepto la actual)
            const totalTables = parseInt(tableSlider ? tableSlider.value : 16);
            let optionsHtml = '<option value="" disabled selected>Mover a...</option>';
            for(let t = 1; t <= totalTables; t++) {
                if(t !== currentTable) {
                    optionsHtml += `<option value="${t}">Celda #${t}</option>`;
                }
            }

            item.innerHTML = `
                <span>${guest}</span>
                <div class="guest-actions">
                    <select class="move-select" title="Mover a otra celda">
                        ${optionsHtml}
                    </select>
                    <button type="button" class="delete-btn" title="Eliminar" data-index="${index}">×</button>
                </div>
            `;
            
            // Lógica para eliminar invitado
            item.querySelector('.delete-btn').addEventListener('click', () => {
                tableData[currentTable].splice(index, 1);
                renderGuestList();
                updateGuestCount(currentTable);
            });

            // Lógica para mover invitado a otra mesa
            item.querySelector('.move-select').addEventListener('change', (e) => {
                const targetTable = parseInt(e.target.value);
                if(targetTable) {
                    tableData[currentTable].splice(index, 1); // Quitar de actual
                    
                    if(!tableData[targetTable]) tableData[targetTable] = [];
                    tableData[targetTable].push(guest); // Añadir a destino
                    
                    renderGuestList();
                    updateGuestCount(currentTable);
                    updateGuestCount(targetTable);
                }
            });

            guestList.appendChild(item);
        });
    }

    function updateGuestCount(tableNumber) {
        const countEl = document.getElementById(`guest-count-${tableNumber}`);
        if (countEl) {
            countEl.textContent = `${tableData[tableNumber].length} Invitados`;
        }
    }

    if(addGuestForm) {
        addGuestForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = newGuestInput.value.trim();
            if (name && currentTable !== null) {
                tableData[currentTable].push(name);
                newGuestInput.value = '';
                renderGuestList();
                updateGuestCount(currentTable);
            }
        });
    }

    // -- LÓGICA DE ALÉRGENOS --
    const allergensList = [
        "Gluten", "Crustáceos", "Huevos", "Pescado", "Cacahuetes", "Soja", "Lácteos",
        "Frutos de cáscara", "Apio", "Mostaza", "Sésamo", "Sulfitos", "Altramuces", "Moluscos"
    ];
    
    const allergensData = new Array(14).fill(0);

    const allergensGrid = document.getElementById('allergens-grid');
    const allergenModalOverlay = document.getElementById('allergen-modal-overlay');
    const closeAllergenModalBtn = document.getElementById('close-allergen-modal');
    const allergenModalCount = document.getElementById('allergen-modal-count');
    const allergenModalSlider = document.getElementById('allergen-modal-slider');
    const allergenModalCategory = document.getElementById('allergen-modal-category');
    const allergenConfirmBtn = document.getElementById('allergen-confirm-btn');

    let currentAllergenIndex = null;

    function renderAllergens() {
        if(!allergensGrid) return;
        allergensGrid.innerHTML = '';
        allergensList.forEach((name, i) => {
            const card = document.createElement('div');
            card.className = 'allergen-card';
            card.innerHTML = `
                <div class="allergen-number-id">${i + 1}</div>
                <div class="allergen-name">${name}</div>
                <div class="allergen-count">${allergensData[i]}</div>
                <div class="allergen-pers-label">PERS.</div>
                <div style="width:20px; height:2px; background:#f1f5f9; margin: 0.75rem auto 0; border-radius: 2px;"></div>
            `;
            
            card.addEventListener('click', () => {
                openAllergenModal(i);
            });
            
            allergensGrid.appendChild(card);
        });
    }

    function openAllergenModal(index) {
        currentAllergenIndex = index;
        allergenModalCategory.textContent = allergensList[index];
        allergenModalSlider.value = allergensData[index];
        allergenModalCount.textContent = allergensData[index];
        allergenModalOverlay.classList.add('active');
    }

    function closeAllergenModal() {
        allergenModalOverlay.classList.remove('active');
        currentAllergenIndex = null;
    }

    if(allergensGrid) {
        renderAllergens();

        if(allergenModalSlider) {
            allergenModalSlider.addEventListener('input', (e) => {
                allergenModalCount.textContent = e.target.value;
            });
        }

        if(closeAllergenModalBtn) {
            closeAllergenModalBtn.addEventListener('click', closeAllergenModal);
        }

        if(allergenConfirmBtn) {
            allergenConfirmBtn.addEventListener('click', () => {
                if(currentAllergenIndex !== null) {
                    allergensData[currentAllergenIndex] = parseInt(allergenModalSlider.value);
                    renderAllergens();
                    closeAllergenModal();
                }
            });
        }
        
        if(allergenModalOverlay) {
            allergenModalOverlay.addEventListener('click', (e) => {
                if(e.target === allergenModalOverlay) closeAllergenModal();
            });
        }
    }

    // -- LÓGICA DE SMART TIMELINE --
    const defaultTimelineData = {
        boda: [
            { time: "14:00", type: "PREPARATIVOS", name: "Sesión Editorial Pre-Evento", icon: "💼" },
            { time: "16:30", type: "RECEPCIÓN", name: "Bienvenida de Invitados", icon: "👋" },
            { time: "17:00", type: "CEREMONIA", name: "Protocolo de Enlace", icon: "🤍" },
            { time: "18:00", type: "CÓCTEL", name: "Degustación de Apertura", icon: "🥂" },
            { time: "20:00", type: "BANQUETE", name: "Cena de Gala", icon: "🍽️" },
            { time: "22:30", type: "BRINDIS", name: "Protocolo de Postre", icon: "🍰" },
            { time: "23:00", type: "FIESTA", name: "Apertura de Pista y Open Bar", icon: "💃" }
        ],
        gala: [
            { time: "19:00", type: "RECEPCIÓN", name: "Alfombra Roja y Photocall", icon: "📸" },
            { time: "20:00", type: "BIENVENIDA", name: "Discurso de apertura", icon: "🎤" },
            { time: "20:30", type: "PREMIOS", name: "Entrega de galardones", icon: "🏆" },
            { time: "22:00", type: "CENA", name: "Cena de Gala", icon: "🍽️" },
            { time: "23:30", type: "CLAUSURA", name: "Discurso y agradecimientos", icon: "✨" },
            { time: "00:00", type: "FIESTA", name: "Cóctel y Networking", icon: "🥂" }
        ],
        corporativo: [
            { time: "09:00", type: "BIENVENIDA", name: "Acreditaciones y Desayuno", icon: "☕" },
            { time: "10:00", type: "PONENCIA", name: "Presentación Anual", icon: "📊" },
            { time: "11:30", type: "COFFEE BREAK", name: "Descanso y café", icon: "🥐" },
            { time: "12:00", type: "MESA REDONDA", name: "Debate con expertos", icon: "🗣️" },
            { time: "14:00", type: "NETWORKING", name: "Comida de empresa", icon: "🍽️" },
            { time: "16:00", type: "WORKSHOP", name: "Actividad Team Building", icon: "🧩" },
            { time: "18:00", type: "CIERRE", name: "Conclusión y despedida", icon: "👋" }
        ],
        social: [
            { time: "18:00", type: "LLEGADA", name: "Recepción de invitados", icon: "👋" },
            { time: "19:00", type: "CÓCTEL", name: "Bienvenida y bebidas", icon: "🍸" },
            { time: "19:30", type: "ACTIVIDAD", name: "Juego o Sorpresa", icon: "🎁" },
            { time: "21:00", type: "CENA", name: "Cena y música", icon: "🎵" },
            { time: "23:00", type: "CELEBRACIÓN", name: "Tarta y brindis", icon: "🎂" },
            { time: "23:30", type: "BAILE", name: "DJ y baile", icon: "🪩" }
        ]
    };

    let currentTimelineCategory = 'boda';
    let currentTimelineBlocks = JSON.parse(JSON.stringify(defaultTimelineData.boda));

    const timelineBlocksContainer = document.getElementById('timeline-blocks');
    const timelineCats = document.querySelectorAll('.cat-btn');
    const addBlockBtn = document.getElementById('add-timeline-block');
    const assistantWarnings = document.getElementById('assistant-warnings');

    function renderTimeline() {
        if(!timelineBlocksContainer) return;
        
        currentTimelineBlocks.sort((a, b) => {
            const timeA = a.time.split(':').map(Number);
            const timeB = b.time.split(':').map(Number);
            return (timeA[0]*60 + timeA[1]) - (timeB[0]*60 + timeB[1]);
        });

        timelineBlocksContainer.innerHTML = '';
        currentTimelineBlocks.forEach((block, index) => {
            const blockEl = document.createElement('div');
            blockEl.className = 'timeline-block';
            blockEl.innerHTML = `
                <div class="t-icon-box">${block.icon}</div>
                <div class="t-time">
                    <input type="time" class="t-time-input" value="${block.time}" data-index="${index}">
                    <span class="icon" style="color:#94a3b8; font-size:1.2rem;">🕒</span>
                </div>
                <div class="t-details">
                    <input type="text" class="t-type-input" list="timeline-actions-list" value="${block.type}" data-index="${index}" placeholder="CATEGORÍA">
                    <input type="text" class="t-name" value="${block.name}" data-index="${index}">
                </div>
                <div class="t-expand" title="Eliminar bloque" data-index="${index}">×</div>
            `;
            timelineBlocksContainer.appendChild(blockEl);
        });

        const timeInputs = timelineBlocksContainer.querySelectorAll('.t-time-input');
        const typeInputs = timelineBlocksContainer.querySelectorAll('.t-type-input');
        const nameInputs = timelineBlocksContainer.querySelectorAll('.t-name');
        const deleteBtns = timelineBlocksContainer.querySelectorAll('.t-expand');

        timeInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                const idx = e.target.getAttribute('data-index');
                currentTimelineBlocks[idx].time = e.target.value;
                checkSimulation();
                renderTimeline();
            });
        });

        typeInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                const idx = e.target.getAttribute('data-index');
                currentTimelineBlocks[idx].type = e.target.value;
            });
        });

        nameInputs.forEach(input => {
            input.addEventListener('input', (e) => {
                const idx = e.target.getAttribute('data-index');
                currentTimelineBlocks[idx].name = e.target.value;
            });
        });

        deleteBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.getAttribute('data-index');
                currentTimelineBlocks.splice(idx, 1);
                renderTimeline();
                checkSimulation();
            });
        });

        checkSimulation();
    }

    function checkSimulation() {
        if(!assistantWarnings) return;
        assistantWarnings.innerHTML = '';
        
        let warnings = [];
        
        if (currentTimelineBlocks.length < 2) {
            warnings.push({ type: 'warning', text: 'Añade más bloques para simular el cronograma.' });
        } else {
            for(let i=0; i<currentTimelineBlocks.length - 1; i++) {
                const b1 = currentTimelineBlocks[i];
                const b2 = currentTimelineBlocks[i+1];
                
                const t1 = b1.time.split(':').map(Number);
                const t2 = b2.time.split(':').map(Number);
                
                const mins1 = t1[0]*60 + t1[1];
                const mins2 = t2[0]*60 + t2[1];
                
                let diff = mins2 - mins1;
                // Si la hora pasa de medianoche
                if(diff < 0) diff += 24 * 60;
                
                if (diff > 120) {
                    warnings.push({ type: 'warning', text: `Mucho tiempo muerto (${diff} min) tras "${b1.name}". Considera adelantar el siguiente bloque.` });
                } else if (diff < 30) {
                    warnings.push({ type: 'warning', text: `Muy poco margen (${diff} min) entre "${b1.name}" y "${b2.name}". Podrían solaparse.` });
                }
            }
        }

        if (warnings.length === 0) {
            assistantWarnings.innerHTML = `
                <div class="warning-card ok-card">
                    <div class="warning-icon">✓</div>
                    <div class="warning-text">El cronograma parece equilibrado. No hay tiempos muertos excesivos ni solapamientos.</div>
                </div>
            `;
        } else {
            warnings.forEach(w => {
                assistantWarnings.innerHTML += `
                    <div class="warning-card">
                        <div class="warning-icon">⚠️</div>
                        <div class="warning-text">${w.text}</div>
                    </div>
                `;
            });
        }
    }

    if (timelineCats) {
        timelineCats.forEach(btn => {
            btn.addEventListener('click', (e) => {
                timelineCats.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                currentTimelineCategory = btn.getAttribute('data-cat');
                currentTimelineBlocks = JSON.parse(JSON.stringify(defaultTimelineData[currentTimelineCategory]));
                
                if (addBlockBtn) {
                    addBlockBtn.textContent = `+ AÑADIR BLOQUE DE ${btn.textContent.toUpperCase()}`;
                }
                
                renderTimeline();
            });
        });
    }

    if (addBlockBtn) {
        addBlockBtn.addEventListener('click', () => {
            currentTimelineBlocks.push({
                time: "23:00", type: "ACTIVIDAD EXTRA", name: "Nueva actividad", icon: "📌"
            });
            renderTimeline();
        });
    }

    if(document.getElementById('timeline-cats')) {
        renderTimeline();
    }

    // -- LÓGICA DEL CATÁLOGO DE EVENTOS (MENÚS) --
    const menusCatalog = [
        {
            title: "Experiencia Gourmet", icon: "⭐", bgIcon: "#fffbeb", colorIcon: "#f59e0b", price: 85,
            desc: "Una selección de alta cocina para paladares exigentes.",
            dishes: [
                "Tartar de atún rojo con aguacate, lima y aire de soja",
                "Consomé de ave clarificado con lascas de trufa negra",
                "Sorbete de mandarina al Grand Marnier para limpiar el paladar",
                "Solomillo de buey con reducción de vino tinto y chalotas glaseadas",
                "Milhojas de patata confitada con romero y flor de sal",
                "Coulant de chocolate belga (70%) con helado de vainilla bourbon"
            ]
        },
        {
            title: "Banquete Rústico", icon: "🔥", bgIcon: "#fff1f2", colorIcon: "#f43f5e", price: 55,
            desc: "Sabores tradicionales cocinados a fuego lento.",
            dishes: [
                "Tablas de embutidos ibéricos y selección de quesos curados",
                "Pimientos del piquillo rellenos de bacalao en salsa vizcaína",
                "Ensalada de tomate de huerta con ventresca de atún y AOVE",
                "Cordero lechal asado al horno de leña con patatas panaderas",
                "Verduras de temporada a la brasa con sal romesco",
                "Tarta de queso artesanal con coulis de frutos del bosque"
            ]
        },
        {
            title: "Esencia Mediterránea", icon: "🌊", bgIcon: "#eff6ff", colorIcon: "#3b82f6", price: 65,
            desc: "Ingredientes frescos del mar y de la huerta.",
            dishes: [
                "Mejillones al vapor con cítricos, hierbabuena y pimienta rosa",
                "Fritura de pescadito de la lonja con toque de limón",
                "Arroz a banda con socarrat auténtico y alioli de azafrán",
                "Lubina a la espalda con ajada tradicional y brotes verdes",
                "Gambas rojas a la plancha con cristales de sal Maldon",
                "Sorbete de limón al cava con ralladura de lima y menta fresca"
            ]
        },
        {
            title: "Cóctel Premium", icon: "🍸", bgIcon: "#faf5ff", colorIcon: "#a855f7", price: 45,
            desc: "Formato dinámico con bocados sofisticados.",
            dishes: [
                "Croquetas de jamón ibérico de bellota (Reserva 5 Jotas)",
                "Mini hamburguesas de wagyu con cebolla caramelizada y queso brie",
                "Brochetas de langostinos al curry rojo y leche de coco",
                "Dados de salmón marinado en soja, jengibre y sésamo tostado",
                "Chupito de salmorejo cordobés con virutas de jamón crujiente",
                "Surtido de brochetas de fruta osmotizada y menta"
            ]
        },
        {
            title: "Delicias Veganas", icon: "🌿", bgIcon: "#f0fdf4", colorIcon: "#22c55e", price: 50,
            desc: "Innovación vegetal con el máximo sabor.",
            dishes: [
                "Carpaccio de remolacha con frutos secos y vinagreta de Módena",
                "Hummus de garbanzos tradicional con crudités de temporada",
                "Lasaña de berenjena y setas silvestres con bechamel de anacardos",
                "Risotto de calabaza asada, salvia fresca y piñones tostados",
                "Mousse de mango y coco con ralladura de lima kafir",
                "Brocheta de piña baby a la brasa con toque de menta"
            ]
        },
        {
            title: "Menú Personalizado", icon: "✍️", bgIcon: "#f8fafc", colorIcon: "#475569", price: 70,
            desc: "Crea tu propia combinación de platos a medida.",
            isCustom: true,
            dishes: []
        }
    ];

    let currentMenuPage = 0;
    const menuContent = document.getElementById('menu-content');
    const menuPrevBtn = document.getElementById('menu-prev-btn');
    const menuNextBtn = document.getElementById('menu-next-btn');
    const menuDots = document.getElementById('menu-pagination-dots');

    function renderMenuPage(index) {
        if(!menuContent) return;
        const menuData = menusCatalog[index];
        
        if(menuData.isCustom) {
            if(menuData.isDesigning) {
                // Render the form view
                menuContent.innerHTML = `
                    <div class="custom-menu-view">
                        <div class="custom-menu-header-center">
                            <div class="custom-menu-icon close-design-mode" style="background: #fff1f2; color: #ef4444; cursor: pointer;">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </div>
                            <h3>Crea tu Propio Menú</h3>
                            <p>Personaliza cada detalle de tu banquete especial.</p>
                        </div>

                        <div class="cm-form-box">
                            <div class="cm-form-group">
                                <label>PRIMER PLATO</label>
                                <input type="text" id="cm-dish-1" placeholder="Ej: Ensalada de bogavante...">
                            </div>
                            <div class="cm-form-group">
                                <label>SEGUNDO PLATO</label>
                                <input type="text" id="cm-dish-2" placeholder="Ej: Solomillo al foie...">
                            </div>
                            <div class="cm-form-group">
                                <label>POSTRE</label>
                                <input type="text" id="cm-dish-3" placeholder="Ej: Degustación de cítricos...">
                            </div>
                            
                            <div class="cm-form-actions">
                                <button type="button" class="cm-btn-secondary close-design-mode">Atrás</button>
                                <button type="button" class="cm-btn-primary" id="cm-submit-proposal">
                                    ENVIAR PROPUESTA 
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="22" y1="2" x2="11" y2="13"></line>
                                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                `;

                // Event Listeners for form view
                const closers = menuContent.querySelectorAll('.close-design-mode');
                closers.forEach(c => c.addEventListener('click', () => {
                    menuData.isDesigning = false;
                    renderMenuPage(index);
                }));

                const submitBtn = document.getElementById('cm-submit-proposal');
                if(submitBtn) {
                    submitBtn.addEventListener('click', () => {
                        const d1 = document.getElementById('cm-dish-1').value;
                        const d2 = document.getElementById('cm-dish-2').value;
                        const d3 = document.getElementById('cm-dish-3').value;
                        alert('Propuesta enviada:\\nPrimer Plato: ' + (d1||'-') + '\\nSegundo Plato: ' + (d2||'-') + '\\nPostre: ' + (d3||'-'));
                        menuData.isDesigning = false;
                        renderMenuPage(index);
                    });
                }

            } else {
                // Render the purple box view
                menuContent.innerHTML = `
                    <div class="custom-menu-view">
                        <div class="custom-menu-header-center">
                            <div class="custom-menu-icon open-design-mode" style="cursor: pointer; transition: transform 0.2s;">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="12" y1="8" x2="12" y2="16"></line>
                                    <line x1="8" y1="12" x2="16" y2="12"></line>
                                </svg>
                            </div>
                            <h3>Crea tu Propio Menú</h3>
                            <p>Personaliza cada detalle de tu banquete especial.</p>
                        </div>

                        <div class="custom-menu-purple-box">
                            <div class="cm-top-row">
                                <div class="cm-comensales-info">
                                    <span class="cm-label">COMENSALES</span>
                                    <span class="cm-value" id="custom-comensales-val">${menuData.comensales || 50}</span>
                                </div>
                                <div class="cm-people-icon">
                                    <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="9" cy="7" r="4"></circle>
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                    </svg>
                                </div>
                            </div>

                            <input type="range" min="20" max="500" value="${menuData.comensales || 50}" class="cm-slider" id="custom-comensales-slider">

                            <div class="cm-info-boxes">
                                <div class="cm-info-box">
                                    <span class="cm-info-label">INCREMENTO</span>
                                    <span class="cm-info-val">Unidad a Unidad</span>
                                </div>
                                <div class="cm-info-box">
                                    <span class="cm-info-label">MÍNIMO</span>
                                    <span class="cm-info-val">20 personas</span>
                                </div>
                            </div>

                            <button type="button" class="cm-design-btn open-design-mode">DISEÑAR PLATOS 🍴</button>
                        </div>
                    </div>
                `;

                // Event Listeners for purple view
                const openers = menuContent.querySelectorAll('.open-design-mode');
                openers.forEach(o => o.addEventListener('click', () => {
                    menuData.isDesigning = true;
                    renderMenuPage(index);
                }));
                
                const cmSlider = document.getElementById('custom-comensales-slider');
                const cmValEl = document.getElementById('custom-comensales-val');
                if(cmSlider && cmValEl) {
                    cmSlider.addEventListener('input', (e) => {
                        cmValEl.textContent = e.target.value;
                        menuData.comensales = e.target.value;
                    });
                }
            }
            
            if(menuDots) {
                menuDots.innerHTML = menusCatalog.map((_, i) => `<span class="menu-dot ${i === index ? 'active' : ''}"></span>`).join('');
            }
            return;
        }

        // Render normal view for pre-set menus
        const dishesHtml = `
            <ul class="dishes-list">
                ${menuData.dishes.map(d => `<li>${d}</li>`).join('')}
            </ul>
        `;

        menuContent.innerHTML = `
            <div class="menu-info-top">
                <div class="menu-icon-box" style="background: ${menuData.bgIcon}; color: ${menuData.colorIcon};">
                    ${menuData.icon}
                </div>
                <div class="menu-title-area">
                    <h4>MENÚ ${index + 1} DE ${menusCatalog.length}</h4>
                    <h3>${menuData.title}</h3>
                    <p>${menuData.desc}</p>
                </div>
            </div>

            <div class="menu-details-grid">
                <div class="menu-card">
                    <h5><span class="icon">🍴</span> Platos Incluidos</h5>
                    ${dishesHtml}
                </div>

                <div class="menu-card">
                    <div class="comensales-header">
                        <h5><span class="icon">👥</span> Comensales</h5>
                        <span class="comensales-value" id="comensales-val">20</span>
                    </div>
                    <input type="range" min="10" max="500" value="20" class="comensales-slider" id="comensales-slider">
                    
                    <div class="budget-details">
                        <div class="budget-row">
                            <span>Precio p/p:</span>
                            <span id="price-pp">${menuData.price}€</span>
                        </div>
                        <div class="budget-total">
                            <span>Presupuesto Estimado:</span>
                            <span id="total-budget">${20 * menuData.price}€</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        if(menuDots) {
            menuDots.innerHTML = menusCatalog.map((_, i) => `<span class="menu-dot ${i === index ? 'active' : ''}"></span>`).join('');
        }

        const slider = document.getElementById('comensales-slider');
        const valEl = document.getElementById('comensales-val');
        const totalEl = document.getElementById('total-budget');

        if(slider && valEl && totalEl) {
            slider.addEventListener('input', (e) => {
                const num = parseInt(e.target.value);
                valEl.textContent = num;
                totalEl.textContent = `${num * menuData.price}€`;
            });
        }
    }

    if(menuContent) {
        renderMenuPage(currentMenuPage);

        menuPrevBtn.addEventListener('click', () => {
            if (currentMenuPage > 0) {
                currentMenuPage--;
                renderMenuPage(currentMenuPage);
            }
        });

        menuNextBtn.addEventListener('click', () => {
            if (currentMenuPage < menusCatalog.length - 1) {
                currentMenuPage++;
                renderMenuPage(currentMenuPage);
            }
        });
    }

    // -- LÓGICA DEL CATÁLOGO DE BEBIDAS --
    const drinksCatalog = [
        {
            category: "Agua", icon: "💧", unit: "botellas",
            items: ["Agua Mineral Natural", "Agua con Gas", "Agua de Manantial", "Agua con Limón", "Agua de Coco", "Agua Infusionada con Pepino", "Agua Premium Fiji", "Agua Perrier", "Agua Evian", "Agua con Gas y Menta"]
        },
        {
            category: "Refrescos", icon: "🥤", unit: "vasos",
            items: ["Cola Tradicional", "Cola Zero", "Refresco de Limón", "Refresco de Naranja", "Ginger Ale", "Tónica Premium", "Sprite", "Nestea Limón", "Aquarius Naranja", "Bitter Kas"]
        },
        {
            category: "Cerveza", icon: "🍺", unit: "cañas/botellines",
            items: ["Lager Suave", "IPA Artesanal", "Cerveza de Trigo", "Cerveza Negra", "Pilsner Especial", "Cerveza 0,0%", "Radler Limón", "Porter Intensa", "Amber Ale", "Cerveza de Abadía"]
        },
        {
            category: "Vinos", icon: "🍷", unit: "copas", hasBottles: true,
            items: ["Rioja Crianza", "Ribera del Duero", "Rueda Verdejo", "Albariño Rías Baixas", "Chardonnay Reserva", "Cabernet Sauvignon", "Vino Rosado Provence", "Cava Brut Nature", "Champagne Laurent-Perrier", "Vino Dulce Pedro Ximénez"]
        },
        {
            category: "Licores y Fuertes", icon: "🥃", unit: "copas",
            items: ["Whisky Escocés 12 años", "Ron Añejo Superior", "Ginebra Premium", "Vodka Destilado", "Tequila Reposado", "Bourbon Americano", "Licor de Hierbas", "Baileys Irish Cream", "Brandy de Jerez", "Mezcal Artesanal"]
        }
    ];

    let currentCatalogPage = 0;
    const catalogItemsContainer = document.getElementById('catalog-items');
    const pageIndicator = document.getElementById('current-page');
    const categoryTitle = document.getElementById('category-title');
    const pageIcon = document.getElementById('page-icon');
    const prevPageBtn = document.getElementById('prev-page');
    const nextPageBtn = document.getElementById('next-page');
    const paginationDots = document.getElementById('pagination-dots');

    const barraLibreToggle = document.getElementById('barraLibre');
    const toggleContainer = document.getElementById('barra-libre-toggle-container');
    const drinksCatalogMain = document.getElementById('drinks-catalog-main');
    const barraLibreLockScreen = document.getElementById('barra-libre-lock-screen');
    const volverCatalogoBtn = document.getElementById('volver-catalogo');

    function renderCatalogPage(index) {
        if(!catalogItemsContainer) return;
        const pageData = drinksCatalog[index];
        pageIndicator.textContent = index + 1;
        categoryTitle.textContent = pageData.category;
        pageIcon.textContent = pageData.icon;

        catalogItemsContainer.innerHTML = '';
        
        pageData.items.forEach((item, i) => {
            const drinkEl = document.createElement('div');
            drinkEl.className = 'drink-item';
            
            if (pageData.hasBottles) {
                drinkEl.innerHTML = `
                    <div class="drink-name">${item}</div>
                    
                    <div class="drink-sub-item">
                        <div class="drink-header">
                            <span class="drink-sub-label">Copas individuales</span>
                            <span class="drink-value-display"><span id="val-${index}-${i}-copas">0</span> copas</span>
                        </div>
                        <input type="range" min="0" max="100" value="0" class="drink-slider" id="slider-${index}-${i}-copas">
                    </div>

                    <div class="drink-sub-item">
                        <div class="drink-header">
                            <span class="drink-sub-label">Botellas completas</span>
                            <span class="drink-value-display"><span id="val-${index}-${i}-botellas">0</span> botellas</span>
                        </div>
                        <input type="range" min="0" max="50" value="0" class="drink-slider" id="slider-${index}-${i}-botellas">
                    </div>
                `;
            } else {
                drinkEl.innerHTML = `
                    <div class="drink-header">
                        <span class="drink-name">${item}</span>
                        <span class="drink-value-display"><span id="val-${index}-${i}">0</span> ${pageData.unit}</span>
                    </div>
                    <input type="range" min="0" max="200" value="0" class="drink-slider" id="slider-${index}-${i}">
                `;
            }
            catalogItemsContainer.appendChild(drinkEl);

            // Add events
            if (pageData.hasBottles) {
                const sliderCopas = drinkEl.querySelector(`#slider-${index}-${i}-copas`);
                const valCopas = drinkEl.querySelector(`#val-${index}-${i}-copas`);
                sliderCopas.addEventListener('input', (e) => valCopas.textContent = e.target.value);

                const sliderBotellas = drinkEl.querySelector(`#slider-${index}-${i}-botellas`);
                const valBotellas = drinkEl.querySelector(`#val-${index}-${i}-botellas`);
                sliderBotellas.addEventListener('input', (e) => valBotellas.textContent = e.target.value);
            } else {
                const slider = drinkEl.querySelector(`#slider-${index}-${i}`);
                const val = drinkEl.querySelector(`#val-${index}-${i}`);
                slider.addEventListener('input', (e) => val.textContent = e.target.value);
            }
        });

        // Update dots
        if(paginationDots) {
            Array.from(paginationDots.children).forEach((dot, i) => {
                dot.className = i === index ? 'dot active' : 'dot';
            });
        }
    }

    if(catalogItemsContainer) {
        renderCatalogPage(currentCatalogPage);

        if(barraLibreToggle) {
            barraLibreToggle.addEventListener('change', (e) => {
                if(e.target.checked) {
                    drinksCatalogMain.style.display = 'none';
                    barraLibreLockScreen.style.display = 'block';
                    toggleContainer.classList.add('active');
                } else {
                    drinksCatalogMain.style.display = 'block';
                    barraLibreLockScreen.style.display = 'none';
                    toggleContainer.classList.remove('active');
                }
            });
        }

        if(volverCatalogoBtn) {
            volverCatalogoBtn.addEventListener('click', (e) => {
                e.preventDefault();
                barraLibreToggle.checked = false;
                barraLibreToggle.dispatchEvent(new Event('change'));
            });
        }

        prevPageBtn.addEventListener('click', () => {
            if (currentCatalogPage > 0) {
                currentCatalogPage--;
                renderCatalogPage(currentCatalogPage);
            }
        });

        nextPageBtn.addEventListener('click', () => {
            if (currentCatalogPage < drinksCatalog.length - 1) {
                currentCatalogPage++;
                renderCatalogPage(currentCatalogPage);
            }
        });
        
        // Peticiones especiales
        const sendReqBtn = document.querySelector('.send-request-btn');
        const reqInput = document.getElementById('special-drink-request');
        if(sendReqBtn && reqInput) {
            sendReqBtn.addEventListener('click', () => {
                if(reqInput.value.trim() !== '') {
                    alert('Petición especial enviada: ' + reqInput.value);
                    reqInput.value = '';
                }
            });
        }
    }

    // -- LÓGICA DE MOBILIARIO Y MENAJE --
    const btnCustomFurniture = document.getElementById('btn-custom-furniture');
    
    if (btnCustomFurniture) {
        btnCustomFurniture.addEventListener('click', () => {
            window.open('https://www.alquilereskava.com/', '_blank');
        });
    }
});
