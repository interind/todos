import { Link } from 'react-router-dom';

function TodoList(props) {
  return (
    <section>
      <h1>Дела</h1>
      <table className="table is-hoverable is-fullwidth">
        <tbody>
          {props.list.map((item) => (
            <tr key={item.key}>
              <td>
                <Link to={`/${item.key}`}>
                  {item.done && <del>{item.title}</del>}
                  {!item.done && item.title}
                </Link>
              </td>
              <td>
                <button
                  type="button"
                  className="button is-success is-fullwidth"
                  title="Пометить как сделано"
                  onClick={() => props.setDone(item.key)}
                >
                  {item.done ? String.fromCharCode(8634) : String.fromCharCode(9745)}
                </button>
              </td>
              <td>
                <button
                  type="button"
                  className="button is-danger is-fullwidth"
                  title="Удалить"
                  onClick={props.delete.bind(null, item.key)}
                >
                  &#9746;
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default TodoList;
