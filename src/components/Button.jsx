const Button = ({type = "button", onClick, children, styles}) => {
    return (
        <button type={type} onClick={onClick} className={styles}>
            {children}
        </button>
    )
}

export default Button;