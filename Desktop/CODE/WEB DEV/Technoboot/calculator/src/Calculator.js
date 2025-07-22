import React, { Component } from 'react';

class Calculator extends Component {
    constructor(props) {
        super(props);
        this.state = {
            value: '',
            a: '',
            b: '',
            output: ''
        };
    }

    handleNumberClick = (num) => {
        if (this.state.a === '') {
            this.setState({ a: this.state.a + num });
        } else {
            this.setState({ b: this.state.b + num });
        }
    };

    handleOperation = (operator) => {
        const { a, b } = this.state;
        const numA = parseFloat(a);
        const numB = parseFloat(b);
        let result = '';
        if (isNaN(numA) || isNaN(numB)) return;

        switch (operator) {
            case '+':
                result = numA + numB;
                break;
            case '-':
                result = numA - numB;
                break;
            case '*':
                result = numA * numB;
                break;
            case '/':
                result = numA / numB;
                break;
            default:
                break;
        }

        this.setState({ output: result, a: '', b: '', value: result });
    };

    render() {
        return (
            <div>
                <center>
                    <div className='container'>
                        <input className='input' value={this.state.value} readOnly />
                        <div className='num'>
                            <button className='btn' onClick={() => this.handleOperation('+')}>+</button>
                            <button className='btn' onClick={() => this.handleOperation('-')}>-</button>
                            <button className='btn' onClick={() => this.handleOperation('')}></button>
                            <button className='btn' onClick={() => this.handleOperation('/')}>/</button>
                        </div>
                        <div className='num'>
                            <button className='btn' onClick={() => this.handleNumberClick('1')}>1</button>
                            <button className='btn' onClick={() => this.handleNumberClick('2')}>2</button>
                            <button className='btn' onClick={() => this.handleNumberClick('3')}>3</button>
                        </div>
                        <div className='num'>
                            <button className='btn' onClick={() => this.handleNumberClick('4')}>4</button>
                            <button className='btn' onClick={() => this.handleNumberClick('5')}>5</button>
                            <button className='btn' onClick={() => this.handleNumberClick('6')}>6</button>
                        </div>
                        <div className='num'>
                            <button className='btn' onClick={() => this.handleNumberClick('7')}>7</button>
                            <button className='btn' onClick={() => this.handleNumberClick('8')}>8</button>
                            <button className='btn' onClick={() => this.handleNumberClick('9')}>9</button>
                        </div>
                        <div className='num'>
                            <button className='btn' onClick={() => this.handleNumberClick('0')}>0</button>
                        </div>
                        
                    </div>
                </center>
            </div>
        );
    }
}

export default Calculator;