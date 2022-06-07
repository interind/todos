import { Component } from "react";
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import TodoAdd from "./components/TodoAdd";
import TodoDetail from "./components/TodoDetail";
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
    this.delete = this.delete.bind(this);
    this.add = this.add.bind(this);
    this.getDeed = this.getDeed.bind(this);
  }

  getDeed(key) {
    key = +key;
    return this.state.data.find((current) => current.key === key);
  }

  add(deed) {
    this.state.data.push(deed);
    this.setState((state) => ({}));
  }

  delete(key) {
    const newData = this.state.data.filter((el) => el.key !== key);
    this.setState((state) => ({data: newData}));
  }
  setDone(key) {
    const deed = this.state.data.find((current) => current.key === key);
    if (deed) {
      deed.done = !deed.done;
    }
    this.setState((state) => ({}));
  }
    getActive({ isActive }) {
        return 'navbar-item is-uppercase' +
                (!isActive ? 'is-active' : '');
    }


  render() {
    return (
      <HashRouter>
        <nav className="navbar is-light">
          <div className="navbar-brand">
            <NavLink
              to="/"
              className={this.getActive}
            >
              Todos
            </NavLink>
          </div>
          <div className="navbar-menu">
            <div className="navbar-start">
              <NavLink
                to="/add"
                className={this.getActive}
              >
                Создать дело
              </NavLink>
            </div>
          </div>
        </nav>
        <main className="content px-6 mt-6">
          <Routes>
            <Route path="/" exact element={
              <TodoList list={this.state.data}
                        setDone={this.setDone}
                        delete={this.delete} />
              }
            />
            <Route path="/add" exact element={
                <TodoAdd add={this.add} />
              }
            />
            <Route path="/:key" element={<TodoDetail getDeed={this.getDeed} />} />
          </Routes>
        </main>
      </HashRouter>
    );
  }
}


export default App;
