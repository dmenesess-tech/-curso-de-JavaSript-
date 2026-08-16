class Product {
    constructor(Nombre, Precio, Año) {
        this.name = Nombre;
        this.price = Precio;
        this.year = Año;
    }
}

class UI {
    addProduct(product) {
       const ListaProductos = document.getElementById('product-list');
       const Elemento = document.createElement('div');
       Elemento.innerHTML = `
            <div class="card mb-3">
                <div class="card-header d-flex justify-content-between align-items-center">
                    <strong>${product.name}</strong>
                    <div class="d-flex align-items-center">
                        <span class="text-muted mr-2">${product.year}</span>
                        <a href="#" class="text-dark" name="delete">&times;</a>
                    </div>
                </div>
                <div class="card-body">
                    Precio Q. ${product.price}
                </div>
            </div>
       `;
       ListaProductos.appendChild(Elemento);
    }

    resetForm() {
        const form = document.getElementById('product-form');
        form.reset();
        form.classList.remove('was-validated');
    }

    deleteProduct(element){
        if(element && element.name === 'delete') {
            element.closest('.card').remove();
            this.showMessage('Producto eliminado del inventario', 'info');
        }
    }

   showMessage(message, cssClass) {
    const div = document.createElement('div');
    div.className = `alert alert-${cssClass} mt-2`;
    div.appendChild(document.createTextNode(message));
    const container = document.querySelector('.container');
    const app = document.querySelector('#App');
    container.insertBefore(div, app);
    setTimeout(function () {
        div.remove();
        }, 3000);
    }
}

document.getElementById('product-form')
    .addEventListener('submit', function (e) {
        const form = e.target;
        form.classList.add('was-validated');

        const name = document.getElementById('name').value;
        const price = document.getElementById('price').value;
        const year = document.getElementById('Año').value;

        const product = new Product(name, price, year);

        const ui = new UI();

        if(!form.checkValidity()) {
            e.preventDefault();
            return;
        }

        ui.addProduct(product);
        ui.resetForm();
        ui.showMessage('Producto registrado con éxito', 'success');

        e.preventDefault();
});

document.getElementById('product-list').addEventListener('click', function(e) {
    const deleteBtn = e.target.closest('[name="delete"]');
    if (deleteBtn) {
        e.preventDefault();
        const ui = new UI();
        ui.deleteProduct(deleteBtn);
    }
});