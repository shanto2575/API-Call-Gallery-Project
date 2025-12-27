function Card(props) {
    return (
        
            <section className="Card">
                <img src={props.img} alt="profile pic" />
                <h2>{props.user}</h2>
                <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius,
                ratione?
                </p>
                <button>View Profile</button>
            </section>
            
        
    );
    }

export default Card;
