import React from 'react'

export function getImageUrl(person, size = 's') {
    return (
        'https://i.imgur.com/' +
        person.imageId +
        size +
        '.jpg'
    );
}

// Componente padre
function Avatar({ person, size = 100 }) {
    return (
        <div className="text-center mx-3">
            <img
                src={getImageUrl(person)}
                alt={person.name}
                width={size}
                height={size}
                className="rounded-circle shadow"
                style={{ objectFit: "cover" }}
            />
            <p className="mt-2 fw-semibold">{person.name}</p>
        </div>
    );
}

// Componente hijo
export const Props = () => {
    return (
        <div>
            <h1 className="text-center mt-4">Props</h1>
            <p className="lead text-center mx-auto" style={{ maxWidth: "750px" }}>
                Los props en React son objetos utilizados para pasar datos y configuraciones
                desde un componente padre a sus componentes hijos, permitiendo que los
                componentes sean dinámicos y reutilizables.
            </p>

            <p className="text-center text-muted mx-auto mb-5" style={{ maxWidth: "750px" }}>
                Son inmutables (solo lectura), lo que significa que un componente hijo no puede
                modificar las props que recibe del padre.
            </p>

            <div className="d-flex justify-content-center flex-wrap">

                <Avatar
                    size={180}
                    person={{
                        name: 'Katsuko Saruhashi',
                        imageId: 'YfeOqp2'
                    }}
                />

                <Avatar
                    size={150}
                    person={{
                        name: 'Aklilu Lemma',
                        imageId: 'OKS67lh'
                    }}
                />

                <Avatar
                    size={120}
                    person={{
                        name: 'Lin Lanying',
                        imageId: '1bX5QH6'
                    }}
                />

            </div>
        </div>
    )
};