import React, { useState, useEffect } from 'react';
import { InteractiveExampleType } from '../types';

// --- UI Kit Components ---
const InteractiveContainer: React.FC<{children: React.ReactNode, title: string}> = ({ children, title }) => (
  <div className="bg-gray-900/80 border border-gray-700 rounded-lg p-4 w-full h-full flex flex-col text-sm md:text-base">
    <div className="flex items-center gap-2 mb-4 text-gray-400">
        <span className="w-3 h-3 bg-red-500 rounded-full"></span>
        <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
        <span className="w-3 h-3 bg-green-500 rounded-full"></span>
        <span className="ml-auto font-mono text-xs">{title}</span>
    </div>
    <div className="flex-grow flex flex-col items-center justify-center gap-2 text-white">
        {children}
    </div>
  </div>
);

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} className="bg-gray-800 border-gray-600 rounded w-24 px-2 py-1 text-white font-mono text-center" />
);

const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = (props) => (
    <button {...props} className="bg-cyan-500/20 border border-cyan-500 rounded px-3 py-1 font-mono hover:bg-cyan-500/40 transition-colors" />
);

const Result: React.FC<{label: string, value: string | number | boolean}> = ({label, value}) => (
    <div className="mt-2 text-center bg-black/30 p-2 rounded-md w-full">
        <span className="text-gray-400">{label}: </span>
        <span className="font-mono text-lg text-purple-300">{String(value)}</span>
    </div>
)

// --- Individual Examples ---

const ArithmeticExample = () => {
    const [a, setA] = useState(10);
    const [b, setB] = useState(3);
    const [result, setResult] = useState<number | string>('...');
    const calculate = (op: string) => {
        let res;
        switch(op) {
            case '+': res = a + b; break;
            case '-': res = a - b; break;
            case '*': res = a * b; break;
            case '/': res = b !== 0 ? a / b : 'Infinity'; break;
            case '%': res = b !== 0 ? a % b : 'NaN'; break;
            default: res = '...';
        }
        setResult(typeof res === 'number' ? parseFloat(res.toPrecision(4)) : res);
    }
    return (
        <InteractiveContainer title="arithmetic.c">
            <div className="flex items-center gap-2">
                <Input type="number" value={a} onChange={e => setA(Number(e.target.value))} />
                <span className="font-mono text-xl text-cyan-400">?</span>
                <Input type="number" value={b} onChange={e => setB(Number(e.target.value))} />
            </div>
            <div className="grid grid-cols-3 gap-2 mt-2">
                <Button onClick={() => calculate('+')}>+</Button>
                <Button onClick={() => calculate('-')}>-</Button>
                <Button onClick={() => calculate('*')}>*</Button>
                <Button onClick={() => calculate('/')}>/</Button>
                <Button onClick={() => calculate('%')}>%</Button>
            </div>
            <Result label="Result" value={result} />
        </InteractiveContainer>
    );
};

const RelationalExample = () => {
    const [a, setA] = useState(5);
    const [b, setB] = useState(10);
    const [result, setResult] = useState<boolean | string>('...');
    const compare = (op: string) => {
        let res;
        switch(op) {
            case '==': res = a == b; break;
            case '!=': res = a != b; break;
            case '>': res = a > b; break;
            case '<': res = a < b; break;
            case '>=': res = a >= b; break;
            case '<=': res = a <= b; break;
            default: res = '...';
        }
        setResult(res);
    }
    return (
        <InteractiveContainer title="relational.c">
            <div className="flex items-center gap-2">
                <Input type="number" value={a} onChange={e => setA(Number(e.target.value))} />
                <span className="font-mono text-xl text-cyan-400">?</span>
                <Input type="number" value={b} onChange={e => setB(Number(e.target.value))} />
            </div>
            <div className="grid grid-cols-3 gap-2 mt-2">
                <Button onClick={() => compare('==')}>==</Button>
                <Button onClick={() => compare('!=')}>!=</Button>
                <Button onClick={() => compare('>')}>&gt;</Button>
                <Button onClick={() => compare('<')}>&lt;</Button>
                <Button onClick={() => compare('>=')}>&gt;=</Button>
                <Button onClick={() => compare('<=')}>&lt;=</Button>
            </div>
            <Result label="Result" value={result} />
        </InteractiveContainer>
    );
};

const LogicalExample = () => {
    const [a, setA] = useState(true);
    const [b, setB] = useState(false);
    
    return (
        <InteractiveContainer title="logical.c">
             <div className="flex flex-col gap-3 font-mono">
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={a} onChange={() => setA(!a)} /> Condition A is {String(a)}</label>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={b} onChange={() => setB(!b)} /> Condition B is {String(b)}</label>
             </div>
             <div className="grid grid-cols-1 gap-2 mt-2 w-full text-left">
                <div className="bg-black/30 p-2 rounded-md"><span className="text-gray-400">A &amp;&amp; B: </span><span className="text-purple-300">{String(a && b)}</span></div>
                <div className="bg-black/30 p-2 rounded-md"><span className="text-gray-400">A || B: </span><span className="text-purple-300">{String(a || b)}</span></div>
                <div className="bg-black/30 p-2 rounded-md"><span className="text-gray-400">!A: </span><span className="text-purple-300">{String(!a)}</span></div>
             </div>
        </InteractiveContainer>
    );
}

const AssignmentExample = () => {
    const [variable, setVariable] = useState(100);
    const [value, setValue] = useState(50);
    const [operation, setOperation] = useState('...');
    
    const assign = (op: string) => {
        let newVar = variable;
        switch(op) {
            case '=': newVar = value; break;
            case '+=': newVar += value; break;
            case '-=': newVar -= value; break;
            case '*=': newVar *= value; break;
            case '/=': newVar = value !== 0 ? newVar / value : newVar; break;
        }
        setVariable(parseFloat(newVar.toPrecision(4)));
        setOperation(`salary ${op} ${value};`);
    }

    return (
        <InteractiveContainer title="assignment.c">
            <div className="flex flex-col items-center gap-2">
               <div><span className="text-gray-400">salary = </span><Input type="number" value={variable} onChange={e => setVariable(Number(e.target.value))} /></div>
               <div><span className="text-gray-400">bonus = </span><Input type="number" value={value} onChange={e => setValue(Number(e.target.value))} /></div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-2">
                <Button onClick={() => assign('=')}>=</Button>
                <Button onClick={() => assign('+=')}>+=</Button>
                <Button onClick={() => assign('-=')}>-=</Button>
                <Button onClick={() => assign('*=')}>*=</Button>
                <Button onClick={() => assign('/=')}>/=</Button>
            </div>
             <Result label="Last Op" value={operation} />
        </InteractiveContainer>
    );
};

const IncrementDecrementExample = () => {
    const [count, setCount] = useState(0);
    return (
        <InteractiveContainer title="inc_dec.c">
            <p className="text-gray-400">itemCount</p>
            <p className="font-mono text-5xl text-purple-300">{count}</p>
            <div className="flex gap-4 mt-2">
                <Button onClick={() => setCount(c => c + 1)}>itemCount++</Button>
                <Button onClick={() => setCount(c => c - 1)}>itemCount--</Button>
            </div>
        </InteractiveContainer>
    );
};

const BitwiseExample = () => {
    const [a, setA] = useState(5); // 0101
    const [b, setB] = useState(3); // 0011
    
    const toBinary = (n: number) => n.toString(2).padStart(8, '0');

    const results = {
        '&': a & b,
        '|': a | b,
        '^': a ^ b,
        '~a': ~a,
        '<< 1': a << 1,
        '>> 1': a >> 1,
    }

    return (
        <InteractiveContainer title="bitwise.c">
             <div className="flex items-center gap-2 font-mono">
                A = <Input type="number" value={a} onChange={e => setA(e.target.valueAsNumber || 0)} />
                <span className="text-xs text-gray-400">{toBinary(a)}</span>
             </div>
             <div className="flex items-center gap-2 font-mono">
                B = <Input type="number" value={b} onChange={e => setB(e.target.valueAsNumber || 0)} />
                <span className="text-xs text-gray-400">{toBinary(b)}</span>
             </div>
             <div className="grid grid-cols-3 gap-1 mt-2 text-xs font-mono w-full">
                {Object.entries(results).map(([op, res]) => (
                    <div key={op} className="bg-black/30 p-1 rounded-md text-center">
                        <span className="text-cyan-400">{op.includes('a') ? op : `A ${op} B`}</span><br/>
                        <span className="text-purple-300">{res} ({toBinary(res)})</span>
                    </div>
                ))}
             </div>
        </InteractiveContainer>
    )
}

const TernaryExample = () => {
    const [score, setScore] = useState(65);
    const result = score >= 50 ? "Pass" : "Fail";
    return (
        <InteractiveContainer title="ternary.c">
            <p className="font-mono text-center text-gray-400">grade = (score &gt;= 50) ? "Pass" : "Fail";</p>
            <div className="flex items-center gap-2">
                <span className="text-gray-400">score = </span>
                <Input type="number" value={score} onChange={e => setScore(Number(e.target.value))} />
            </div>
            <Result label="grade" value={`"${result}"`} />
        </InteractiveContainer>
    )
}

const CommaExample = () => {
    const [y, setY] = useState('?');
    const [x, setX] = useState('?');
    const [step, setStep] = useState(0);

    const run = () => {
        setStep(1);
        setTimeout(() => {
            setY('5');
            setStep(2);
        }, 800);
        setTimeout(() => {
            setX('7');
            setStep(3);
        }, 1600);
    }
    
    const reset = () => {
        setX('?');
        setY('?');
        setStep(0);
    }

    return (
        <InteractiveContainer title="comma.c">
            <p className="font-mono text-center text-gray-400">x = (y = 5, y + 2);</p>
            <div className="flex flex-col gap-2 font-mono mt-4 text-lg">
                <p>Value of y: <span className={`transition-colors text-purple-300 ${step >= 2 ? 'bg-purple-500/20 px-2 rounded' : ''}`}>{y}</span></p>
                <p>Value of x: <span className={`transition-colors text-purple-300 ${step >= 3 ? 'bg-purple-500/20 px-2 rounded' : ''}`}>{x}</span></p>
            </div>
            <div className="flex items-center gap-4 mt-4">
                <Button onClick={run} disabled={step > 0}>Run</Button>
                <Button onClick={reset}>Reset</Button>
            </div>
        </InteractiveContainer>
    )
}


const InteractiveExample: React.FC<{ type: InteractiveExampleType }> = ({ type }) => {
  switch (type) {
    case InteractiveExampleType.ARITHMETIC:
      return <ArithmeticExample />;
    case InteractiveExampleType.RELATIONAL:
        return <RelationalExample />;
    case InteractiveExampleType.LOGICAL:
        return <LogicalExample />;
    case InteractiveExampleType.ASSIGNMENT:
        return <AssignmentExample />;
    case InteractiveExampleType.INCREMENT_DECREMENT:
        return <IncrementDecrementExample />;
    case InteractiveExampleType.BITWISE:
        return <BitwiseExample />;
    case InteractiveExampleType.TERNARY:
        return <TernaryExample />;
    case InteractiveExampleType.COMMA:
        return <CommaExample />;
    default:
      return null;
  }
};

export default InteractiveExample;
