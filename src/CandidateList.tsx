import './App.css'
interface Props{
    candidates: string[];
    votes: number[];
    onVote: (index : number) => void;
}

function CandidateList({candidates , votes , onVote} : Props){
    return(
        <>
            {candidates.map((name,index) =>(
                <div key={name} className="candidate-card">
                    <button onClick={() => onVote(index)}>
                        Vote {name}
                    </button>
                    <p className="candidate-votes"> {votes[index]}</p>
                </div>
            ))}
        </>
    );
}


export default CandidateList;