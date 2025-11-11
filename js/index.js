

    
        // Datos de usuarios
        const users = {
            'mesero': { password: '1234', role: 'waiter', name: 'Juan Pérez' },
            'admin': { password: 'admin', role: 'admin', name: 'Administrador' }
        };

        // Datos del menú
        const menu = {
            'Entradas': [
                { name: 'Ensalada César', price: 8.99 },
                { name: 'Sopa del Día', price: 6.50 },
                { name: 'Nachos con Queso', price: 9.99 }
            ],
            'Platos Principales': [
                { name: 'Hamburguesa Clásica', price: 12.99 },
                { name: 'Pizza Margarita', price: 14.99 },
                { name: 'Pollo a la Parrilla', price: 16.50 },
                { name: 'Pasta Alfredo', price: 13.99 }
            ],
            'Bebidas': [
                { name: 'Refresco', price: 2.50 },
                { name: 'Jugo Natural', price: 3.50 },
                { name: 'Café', price: 2.00 }
            ],
            'Postres': [
                { name: 'Helado', price: 4.50 },
                { name: 'Cheesecake', price: 5.99 },
                { name: 'Brownie', price: 4.99 }
            ]
        };

        // Estado de las mesas
        let tables = {};
        for (let i = 1; i <= 12; i++) {
            tables[i] = { occupied: false, order: [] };
        }

        let currentUser = null;
        let currentTable = null;
        let currentOrder = [];
        let ordersToday = 0;

        // Login
        function login() {
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            if (users[username] && users[username].password === password) {
                currentUser = { username, ...users[username] };
                showDashboard();
            } else {
                alert('Usuario o contraseña incorrectos');
            }
        }

        // Mostrar Dashboard
        function showDashboard() {
            document.getElementById('loginView').style.display = 'none';
            document.getElementById('dashboardView').classList.add('active');
            document.getElementById('welcomeText').textContent = `Hola, ${currentUser.name}`;
            
            if (currentUser.role === 'admin') {
                document.getElementById('adminActions').style.display = 'block';
            }

            updateTime();
            setInterval(updateTime, 1000);
            renderTables();
        }

        // Actualizar hora
        function updateTime() {
            const now = new Date();
            const timeStr = now.toLocaleTimeString('es-ES');
            document.getElementById('timeDisplay').textContent = timeStr;
        }

        // Renderizar mesas
        function renderTables() {
            const grid = document.getElementById('tablesGrid');
            grid.innerHTML = '';

            for (let i = 1; i <= 12; i++) {
                const table = tables[i];
                const card = document.createElement('div');
                card.className = `table-card ${table.occupied ? 'occupied' : 'available'}`;
                card.onclick = () => openTable(i);
                
                card.innerHTML = `
                    <div class="table-number">Mesa ${i}</div>
                    <span class="table-status ${table.occupied ? 'status-occupied' : 'status-available'}">
                        ${table.occupied ? 'Ocupada' : 'Disponible'}
                    </span>
                `;
                
                grid.appendChild(card);
            }
        }

        // Abrir mesa
        function openTable(tableNum) {
            currentTable = tableNum;
            currentOrder = [];
            document.getElementById('modalTitle').textContent = `Mesa #${tableNum}`;
            
            if (tables[tableNum].occupied) {
                showOrderDetails(tableNum);
            } else {
                showMenu();
            }
            
            document.getElementById('orderModal').classList.add('active');
        }

        // Mostrar menú
        function showMenu() {
            const menuContent = document.getElementById('menuContent');
            menuContent.innerHTML = '<h3 style="color: #333; margin-bottom: 15px;">Menú</h3>';
            
            for (const [category, items] of Object.entries(menu)) {
                const categoryDiv = document.createElement('div');
                categoryDiv.className = 'menu-category';
                categoryDiv.innerHTML = `<h3>${category}</h3>`;
                
                items.forEach((item, idx) => {
                    const itemDiv = document.createElement('div');
                    itemDiv.className = 'menu-item';
                    itemDiv.innerHTML = `
                        <div class="menu-item-info">
                            <div class="menu-item-name">${item.name}</div>
                            <div class="menu-item-price">$${item.price.toFixed(2)}</div>
                        </div>
                        <button class="add-btn" onclick="addItem('${category}', ${idx})">Agregar</button>
                    `;
                    categoryDiv.appendChild(itemDiv);
                });
                
                menuContent.appendChild(categoryDiv);
            }
        }

        // Agregar item al pedido
        function addItem(category, index) {
            const item = menu[category][index];
            currentOrder.push(item);
            updateOrderSummary();
        }

        // Actualizar resumen del pedido
        function updateOrderSummary() {
            const summary = document.getElementById('orderSummary');
            const items = document.getElementById('orderItems');
            
            if (currentOrder.length === 0) {
                summary.style.display = 'none';
                return;
            }
            
            summary.style.display = 'block';
            items.innerHTML = '';
            
            let total = 0;
            currentOrder.forEach((item, idx) => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'order-item';
                itemDiv.innerHTML = `
                    <span>${item.name}</span>
                    <span>$${item.price.toFixed(2)}</span>
                `;
                items.appendChild(itemDiv);
                total += item.price;
            });
            
            document.getElementById('orderTotal').textContent = `Total: $${total.toFixed(2)}`;
        }

        // Confirmar pedido
        function confirmOrder() {
            if (currentOrder.length === 0) {
                alert('El pedido está vacío');
                return;
            }
            
            tables[currentTable].occupied = true;
            tables[currentTable].order = [...currentOrder];
            ordersToday++;
            document.getElementById('ordersCount').textContent = `Pedidos hoy: ${ordersToday}`;
            
            alert('Pedido confirmado exitosamente');
            closeModal();
            renderTables();
        }

        // Mostrar detalles del pedido
        function showOrderDetails(tableNum) {
            const menuContent = document.getElementById('menuContent');
            const order = tables[tableNum].order;
            
            menuContent.innerHTML = '<h3 style="color: #333; margin-bottom: 15px;">Detalles del Pedido</h3>';
            
            let total = 0;
            order.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'menu-item';
                itemDiv.innerHTML = `
                    <div class="menu-item-info">
                        <div class="menu-item-name">${item.name}</div>
                        <div class="menu-item-price">$${item.price.toFixed(2)}</div>
                    </div>
                `;
                menuContent.appendChild(itemDiv);
                total += item.price;
            });
            
            const totalDiv = document.createElement('div');
            totalDiv.style.cssText = 'margin-top: 20px; font-size: 18px; font-weight: bold; text-align: right; color: #667eea;';
            totalDiv.textContent = `Total: $${total.toFixed(2)}`;
            menuContent.appendChild(totalDiv);
            
            const closeBtn = document.createElement('button');
            closeBtn.className = 'confirm-btn';
            closeBtn.textContent = 'Cerrar Mesa';
            closeBtn.style.background = '#ff4757';
            closeBtn.onclick = () => {
                tables[tableNum].occupied = false;
                tables[tableNum].order = [];
                closeModal();
                renderTables();
            };
            menuContent.appendChild(closeBtn);
        }

        // Cerrar modal
        function closeModal() {
            document.getElementById('orderModal').classList.remove('active');
            currentOrder = [];
            currentTable = null;
        }

        // Mostrar ticket de ejemplo
        function showTicketPreview() {
            const ticketContent = document.getElementById('ticketContent');
            const now = new Date();
            
            ticketContent.innerHTML = `
                <div class="ticket">
                    <div class="ticket-header">
                        <div class="ticket-title">RESTAURANTE LA MESA</div>
                        <div class="ticket-info">Calle Principal #123</div>
                        <div class="ticket-info">Tel: (123) 456-7890</div>
                        <div class="ticket-info">Fecha: ${now.toLocaleDateString('es-ES')}</div>
                        <div class="ticket-info">Hora: ${now.toLocaleTimeString('es-ES')}</div>
                    </div>
                    
                    <div class="ticket-info" style="margin-bottom: 10px;">
                        <strong>Mesa:</strong> 5<br>
                        <strong>Mesero:</strong> ${currentUser.name}
                    </div>
                    
                    <div class="ticket-items">
                        <div class="ticket-item">
                            <span>Hamburguesa Clásica</span>
                            <span>$12.99</span>
                        </div>
                        <div class="ticket-item">
                            <span>Refresco</span>
                            <span>$2.50</span>
                        </div>
                        <div class="ticket-item">
                            <span>Helado</span>
                            <span>$4.50</span>
                        </div>
                    </div>
                    
                    <div class="ticket-footer">
                        <div class="ticket-info">Subtotal: $19.99</div>
                        <div class="ticket-info">IVA (10%): $2.00</div>
                        <div class="ticket-total">
                            <span>TOTAL:</span>
                            <span>$21.99</span>
                        </div>
                    </div>
                    
                    <div style="text-align: center; margin-top: 20px; font-size: 12px;">
                        ¡Gracias por su visita!<br>
                        Vuelva pronto
                    </div>
                </div>
            `;
            
            document.getElementById('ticketModal').classList.add('active');
        }

        // Cerrar modal de ticket
        function closeTicketModal() {
            document.getElementById('ticketModal').classList.remove('active');
        }

        // Cerrar sesión
        function logout() {
            currentUser = null;
            document.getElementById('dashboardView').classList.remove('active');
            document.getElementById('loginView').style.display = 'block';
            document.getElementById('username').value = '';
            document.getElementById('password').value = '';
            ordersToday = 0;
        }