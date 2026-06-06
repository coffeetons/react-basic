const Header = (props) => {
const { nomeUsuario } = props //destructure das props
//props.nomeUsuario esta aqui, ao inves de declarar assim,
// vc so estrutura o codigo pra receber essa variavel
    return(
        <>
        <header>
            Bem Vindo, {nomeUsuario}
        </header>
        </>
    )
}

export { Header };