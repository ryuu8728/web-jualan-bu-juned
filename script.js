// Data produk
const products = [
    { name: 'Risol Mayo', price: 2000 },
    { name: 'Dadar Gulung', price: 2000 },
    { name: 'Lemper Abon', price: 2000 },
    { name: 'Kue Pisang', price: 2000 },
    { name: 'Puding Mata Sapi', price: 2000 },
    { name: 'Combro', price: 2000 }
];

// Minimum pembelian
const MINIMUM_ORDER = 10000;

// Nomor WhatsApp (ganti dengan nomor Anda)
const WHATSAPP_NUMBER = '628998471743';

// Fungsi untuk menambah quantity
function increaseQty(index) {
    const qtyInput = document.getElementById(`qty-${index}`);
    let currentQty = parseInt(qtyInput.value);
    qtyInput.value = currentQty + 1;
    updateCart();
}

// Fungsi untuk mengurangi quantity
function decreaseQty(index) {
    const qtyInput = document.getElementById(`qty-${index}`);
    let currentQty = parseInt(qtyInput.value);
    if (currentQty > 0) {
        qtyInput.value = currentQty - 1;
        updateCart();
    }
}

// Fungsi untuk update keranjang
function updateCart() {
    let cart = [];
    let total = 0;
    
    // Loop semua produk
    for (let i = 0; i < products.length; i++) {
        const qtyInput = document.getElementById(`qty-${i}`);
        const qty = parseInt(qtyInput.value);
        
        if (qty > 0) {
            const subtotal = products[i].price * qty;
            cart.push({
                name: products[i].name,
                price: products[i].price,
                qty: qty,
                subtotal: subtotal
            });
            total += subtotal;
        }
    }
    
    // Tampilkan/sembunyikan cart summary
    const cartSummary = document.getElementById('cartSummary');
    const minimumWarning = document.getElementById('minimumWarning');
    const continueBtn = document.getElementById('continueBtn');
    
    if (cart.length > 0) {
        cartSummary.style.display = 'block';
        displayCartItems(cart);
        document.getElementById('totalPrice').textContent = formatRupiah(total);
        
        // Cek minimum pembelian
        if (total < MINIMUM_ORDER) {
            minimumWarning.style.display = 'block';
            continueBtn.disabled = true;
            continueBtn.style.opacity = '0.5';
        } else {
            minimumWarning.style.display = 'none';
            continueBtn.disabled = false;
            continueBtn.style.opacity = '1';
        }
    } else {
        cartSummary.style.display = 'none';
    }
}

// Fungsi untuk menampilkan form customer
function showCustomerForm() {
    let cart = [];
    let total = 0;
    
    // Ambil data pesanan
    for (let i = 0; i < products.length; i++) {
        const qtyInput = document.getElementById(`qty-${i}`);
        const qty = parseInt(qtyInput.value);
        
        if (qty > 0) {
            const subtotal = products[i].price * qty;
            cart.push({
                name: products[i].name,
                price: products[i].price,
                qty: qty,
                subtotal: subtotal
            });
            total += subtotal;
        }
    }
    
    // Tampilkan form
    document.getElementById('customerFormContainer').style.display = 'block';
    document.body.style.overflow = 'hidden'; // Disable scroll body
    
    // Tampilkan ringkasan pesanan di form
    displayFormCartItems(cart);
    document.getElementById('formTotalPrice').textContent = formatRupiah(total);
    
    // Scroll ke atas
    window.scrollTo(0, 0);
}

// Fungsi untuk hide form customer
function hideCustomerForm() {
    document.getElementById('customerFormContainer').style.display = 'none';
    document.body.style.overflow = 'auto'; // Enable scroll body
}

// Fungsi untuk menampilkan item di form
function displayFormCartItems(cart) {
    const formCartItemsDiv = document.getElementById('formCartItems');
    formCartItemsDiv.innerHTML = '';
    
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <span class="cart-item-name">${item.name} x${item.qty}</span>
            <span class="cart-item-price">${formatRupiah(item.subtotal)}</span>
        `;
        formCartItemsDiv.appendChild(itemDiv);
    });
}

// Fungsi untuk menampilkan item di cart
function displayCartItems(cart) {
    const cartItemsDiv = document.getElementById('cartItems');
    cartItemsDiv.innerHTML = '';
    
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <span class="cart-item-name">${item.name} x${item.qty}</span>
            <span class="cart-item-price">${formatRupiah(item.subtotal)}</span>
        `;
        cartItemsDiv.appendChild(itemDiv);
    });
}

// Fungsi format rupiah
function formatRupiah(angka) {
    return 'Rp ' + angka.toLocaleString('id-ID');
}

// Fungsi checkout ke WhatsApp
function checkoutWhatsApp() {
    let cart = [];
    let total = 0;
    
    // Ambil data pesanan
    for (let i = 0; i < products.length; i++) {
        const qtyInput = document.getElementById(`qty-${i}`);
        const qty = parseInt(qtyInput.value);
        
        if (qty > 0) {
            const subtotal = products[i].price * qty;
            cart.push({
                name: products[i].name,
                price: products[i].price,
                qty: qty,
                subtotal: subtotal
            });
            total += subtotal;
        }
    }
    
    // Cek minimum order
    if (total < MINIMUM_ORDER) {
        alert(`Minimum pembelian ${formatRupiah(MINIMUM_ORDER)}`);
        return;
    }
    
    // Ambil data pemesan
    const customerName = document.getElementById('customerName').value.trim();
    const customerAddress = document.getElementById('customerAddress').value.trim();
    const deliveryDate = document.getElementById('deliveryDate').value;
    const deliveryTime = document.getElementById('deliveryTime').value;
    const customerNote = document.getElementById('customerNote').value.trim();
    
    // Validasi data pemesan
    if (!customerName) {
        alert('Mohon isi nama pemesan!');
        document.getElementById('customerName').focus();
        return;
    }
    
    if (!customerAddress) {
        alert('Mohon isi alamat lengkap!');
        document.getElementById('customerAddress').focus();
        return;
    }
    
    if (!deliveryDate) {
        alert('Mohon pilih tanggal pengambilan/pengiriman!');
        document.getElementById('deliveryDate').focus();
        return;
    }
    
    // Format tanggal
    const dateObj = new Date(deliveryDate);
    const formattedDate = dateObj.toLocaleDateString('id-ID', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Buat pesan WhatsApp
    let message = '*PESANAN BARU CEMILAN* 🍰\n';
    message += '================================\n\n';
    
    message += '*📝 DATA PEMESAN:*\n';
    message += `Nama: ${customerName}\n`;
    message += `Alamat: ${customerAddress}\n`;
    message += `Tanggal: ${formattedDate}\n`;
    if (deliveryTime) {
        message += `Waktu: ${deliveryTime}\n`;
    }
    message += '\n';
    
    message += '*🛒 PESANAN:*\n';
    cart.forEach((item, index) => {
        message += `${index + 1}. *${item.name}*\n`;
        message += `   ${item.qty} pcs x ${formatRupiah(item.price)} = ${formatRupiah(item.subtotal)}\n`;
    });
    message += '\n';
    
    message += '================================\n';
    message += `*TOTAL: ${formatRupiah(total)}*\n`;
    message += '================================\n\n';
    
    if (customerNote) {
        message += `*💬 Catatan:*\n${customerNote}\n\n`;
    }
    
    message += 'Mohon konfirmasi pesanan saya. Terima kasih! 🙏';
    
    // Encode dan buka WhatsApp
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Reset form setelah checkout
    setTimeout(() => {
        if (confirm('Pesanan sudah dikirim ke WhatsApp. Reset keranjang?')) {
            resetCart();
        }
    }, 1000);
}

// Fungsi reset keranjang
function resetCart() {
    for (let i = 0; i < products.length; i++) {
        document.getElementById(`qty-${i}`).value = 0;
    }
    
    // Reset form data pemesan
    document.getElementById('customerName').value = '';
    document.getElementById('customerAddress').value = '';
    document.getElementById('deliveryDate').value = '';
    document.getElementById('deliveryTime').value = '';
    document.getElementById('customerNote').value = '';
    
    // Hide form dan enable scroll
    hideCustomerForm();
    
    updateCart();
}

// Set tanggal minimum (hari ini)
document.addEventListener('DOMContentLoaded', function() {
    updateCart();
    
    // Set minimum date untuk input tanggal (hari ini)
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('deliveryDate').setAttribute('min', today);
});