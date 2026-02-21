import React from "react";

export const Content = () => {
  return (
    <main className="container my-4">
      <div className="row">

        {/* PRODUCTOS */}
        <div className="col-lg-8">
          <h4>Productos <small className="text-muted">(6)</small></h4>

          <div className="row g-3 mt-2">

            {/* CARD */}
            <div className="col-md-6">
              <div className="card shadow-sm" id="product-card">
                <div className="row g-0">
                  <div className="col-4 product-img-container">
                    <img
                      src={`${import.meta.env.BASE_URL}img/auricularesBluetooth.png`}
                      className="img-fluid rounded-start"
                      alt="producto"
                    />
                  </div>
                  <div className="col-8">
                    <div className="card-body">
                      <h6 className="card-title">Auriculares Bluetooth</h6>
                      <p className="mb-1 fw-bold">COP $159.900</p>
                      <span className="badge bg-success">En stock</span>

                      <div className="mt-2">
                        <button className="btn btn-sm btn-outline-primary me-2">
                          Editar
                        </button>
                        <button className="btn btn-sm btn-outline-danger">
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card shadow-sm" id="product-card">
                <div className="row g-0">
                  <div className="col-4 product-img-container">
                    <img
                      src={`${import.meta.env.BASE_URL}img/teclado.png`}
                      className="img-fluid rounded-start"
                      alt="producto"
                    />
                  </div>

                  <div className="col-8">
                    <div className="card-body">
                      <h6 className="card-title">Teclado Mecánico</h6>
                      <p className="mb-1 fw-bold">COP $249.000</p>
                      <span className="badge bg-secondary">Pocas unidades</span>

                      <div className="mt-2">
                        <button className="btn btn-sm btn-outline-primary me-2">
                          Editar
                        </button>
                        <button className="btn btn-sm btn-outline-danger">
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6" id="content-product">
              <div className="card shadow-sm" id="product-card">
                <div className="row g-0">
                  <div className="col-4 product-img-container">
                    <img
                      src={`${import.meta.env.BASE_URL}img/smartWatch.png`}
                      className="img-fluid rounded-start"
                      alt="producto"
                    />
                  </div>

                  <div className="col-8">
                    <div className="card-body">
                      <h6 className="card-title">Smartwatch Deportivo</h6>
                      <p className="mb-1 fw-bold">COP $329.000</p>
                      <span className="badge bg-danger">Agotado</span>

                      <div className="mt-2">
                        <button className="btn btn-sm btn-outline-primary me-2">
                          Editar
                        </button>
                        <button className="btn btn-sm btn-outline-danger">
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card shadow-sm" id="product-card">
                <div className="row g-0">
                  <div className="col-4 product-img-container">
                    <img
                      src={`${import.meta.env.BASE_URL}img/camara.png`}
                      className="img-fluid rounded-start"
                      alt="producto"
                    />
                  </div>

                  <div className="col-8">
                    <div className="card-body">
                      <h6 className="card-title">Cámara compacta</h6>
                      <p className="mb-1 fw-bold">COP $1.099.000</p>
                      <span className="badge bg-success">En stock</span>

                      <div className="mt-2">
                        <button className="btn btn-sm btn-outline-primary me-2">
                          Editar
                        </button>
                        <button className="btn btn-sm btn-outline-danger">
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card shadow-sm" id="product-card">
                <div className="row g-0">
                  <div className="col-4 product-img-container">
                    <img
                      src={`${import.meta.env.BASE_URL}img/mouseInalambrico.png`}
                      className="img-fluid rounded-start"
                      alt="producto"
                    />
                  </div>

                  <div className="col-8">
                    <div className="card-body">
                      <h6 className="card-title">Mouse Inalámbrico</h6>
                      <p className="mb-1 fw-bold">COP $49.900</p>
                      <span className="badge bg-success">En stock</span>

                      <div className="mt-2">
                        <button className="btn btn-sm btn-outline-primary me-2">
                          Editar
                        </button>
                        <button className="btn btn-sm btn-outline-danger">
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card shadow-sm" id="product-card">
                <div className="row g-0">
                  <div className="col-4 product-img-container">
                    <img
                      src={`${import.meta.env.BASE_URL}img/ssd.png`}
                      className="img-fluid rounded-start"
                      alt="producto"
                    />
                  </div>

                  <div className="col-8">
                    <div className="card-body">
                      <h6 className="card-title">SSD 1TB</h6>
                      <p className="mb-1 fw-bold">COP $249.000</p>
                      <span className="badge bg-secondary">Pocas unidades</span>

                      <div className="mt-2">
                        <button className="btn btn-sm btn-outline-primary me-2">
                          Editar
                        </button>
                        <button className="btn btn-sm btn-outline-danger">
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* FORMULARIO */}
        <div className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-header bg-secondary text-white text-center">
              Agregar producto
            </div>
            <div className="card-body">

              <div className="mb-2">
                <label className="form-label">Nombre del producto</label>
                <input className="form-control" />
              </div>

              <div className="row">
                <div className="col">
                  <label className="form-label">Precio (COP)</label>
                  <input className="form-control" />
                </div>
                <div className="col">
                  <label className="form-label">Stock</label>
                  <input className="form-control" defaultValue="1" />
                </div>
              </div>

              <div className="mt-2">
                <label className="form-label">Categoría</label>
                <select className="form-select">
                  <option>Selecciona una categoría</option>
                </select>
              </div>

              <div className="mt-2">
                <label className="form-label">URL de imagen</label>
                <input className="form-control" />
              </div>

              <div className="mt-2">
                <label className="form-label">Descripción</label>
                <textarea className="form-control" rows="2"></textarea>
              </div>

              <div className="d-grid gap-2 mt-3">
                <button className="btn btn-success">
                  Agregar al catálogo
                </button>
                <button className="btn btn-primary">
                  Limpiar
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </main>
  );
};