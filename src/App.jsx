import { Component } from "react";
import TodoAdd from "./components/TodoAdd";
import TodoList from "./components/TodoList";

const date1 = new Date(2021, 7, 19, 14, 5);
const date2 = new Date(2021, 7, 19, 15, 23);

const initialData = [
  {
    title: 'Изучить React',
    desc: 'Да поскорее!',
    image: '',
    done: true,
    createdAt: date1.toLocaleDateString(),
    key: date1.getTime(),
  },
  {
    title: 'Написать первое React-приложение',
    desc: 'список дел',
    image: '',
    done: false,
    createdAt: date2.toLocaleDateString(),
    key: date2.getTime(),
  }
];

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {data : initialData};
    this.setDone = this.setDone.bind(this);
    this.add = this.add.bind(this);
  }

  add(deed) {
    this.state.data.push(deed);
    this.setState((state) => ({}));
  }

  setDone(key) {
    const deed = this.state.data.find((current) => current.key === key);
    if (deed) {
      deed.done = !deed.done;
    }
    this.setState((state) => ({}));
  }

  render() {
    return (
      <div>
        <nav className="navbar is-light">
          <div className="navbar-brand">
            <span className="navbar-item is-uppercase">
              Todos
            </span>
          </div>
        </nav>
        <main className="content px-6 mt-6">
          <TodoList list={this.state.data} setDone={this.setDone}/>
          <TodoAdd add={this.add} />
        </main>
      </div>
    );
  }
}


export default App;
