import './Final.css'

function Final({totalQuestions, correctAnswers}){
    return(
        <div className='question'>
            <h2 style={{display:'flex', justifyContent: 'space-between'}}><div>Всего вопросов:</div> {totalQuestions}</h2>
            <h2 style={{display:'flex', justifyContent: 'space-between'}}><div>Правильных ответов:</div> {correctAnswers}</h2>
        </div>
    )

}

export default Final;