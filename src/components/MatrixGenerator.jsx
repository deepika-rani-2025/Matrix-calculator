import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setRows, setCols, generateMatrices, addMatrices } from '../redux/Slice';
import '../styles/styling.css'


function MatrixGenerator() {
  const dispatch = useDispatch();
  const { rows, cols, matrices } = useSelector((state) => state.matrix);

  return (
    <div>
      <input
        type="number"
        value={rows}
        min="1"
        onChange={(e) => dispatch(setRows(Number(e.target.value)))}
      />
      <input
        type="number"
        value={cols}
        min="1"
        onChange={(e) => dispatch(setCols(Number(e.target.value)))}
      />
      <button onClick={() => dispatch(generateMatrices())}>Generate</button>
      {matrices.length > 0 && (
        <button onClick={() => dispatch(addMatrices())}>Add Matrix</button>
      )}

      {matrices.map((m, idx) => (
        <div key={idx}>
          <h5>Sum Matrix {idx + 1}</h5>
          <table>
            <tbody>
              {m.sum.map((r, i) => (
                <tr key={i}>
                  {r.map((v, j) => (
                    <td key={j}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <h5>Product Matrix {idx + 1}</h5>
          <table>
            <tbody>
              {m.product.map((r, i) => (
                <tr key={i}>
                  {r.map((v, j) => (
                    <td key={j}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default MatrixGenerator;
