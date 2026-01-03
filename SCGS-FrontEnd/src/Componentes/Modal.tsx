import { useState } from 'react';
import '../ComponentesStyle/Modal.css'
export const useErroModal = () => {
    const [visivel, setVisivel] = useState(false);
    const [mensagem, setMensagem] = useState('');

    // Função que você vai chamar nas telas
    const mostrarErro = (msg: string) => {
        setMensagem(msg);
        setVisivel(true);
    };

    const fecharModal = () => {
        setVisivel(false);
    };

    // O Componente Visual já pronto
    const ModalComponent = () => {
        if (!visivel) return null;

        return (
            <div className="modal-overlay" onClick={fecharModal}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <h3 className="modal-titulo">Atenção!</h3>
                    <p>{mensagem}</p>
                    <button className="btn-fechar-modal" onClick={fecharModal}>
                        Entendi
                    </button>
                </div>
            </div>
        );
    };

    // Retorna a função para disparar e o componente para desenhar
    return { mostrarErro, ModalComponent };
};