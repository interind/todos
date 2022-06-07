import { Component } from 'react';
import { Navigate } from 'react-router-dom';

class TodoAdd extends Component {
  constructor(props) {
    super(props);
    this.state = {redirect: false};
    this.handleTitleChange = this.handleTitleChange.bind(this);
    this.handleDescChange = this.handleDescChange.bind(this);
    this.handleImageChange = this.handleImageChange.bind(this);
    this.handleFormSubmit = this.handleFormSubmit.bind(this);
    this.clearFormData();
  }

  clearFormData() {
    this.formData = {
      title: '',
      desc: '',
      image: ''
    };
  }

  handleTitleChange(evt) {
    this.formData.title = evt.target.value;
  }

  handleDescChange(evt) {
    this.formData.desc = evt.target.value;
  }

  handleImageChange(evt) {
    const cFiles = evt.target.files;
    if (cFiles.length > 0) {
      const fileReader = new FileReader();
      const that = this;
      fileReader.onload = () => {
        that.formData.image = fileReader.result;
      }
      fileReader.readAsDataURL(cFiles[0]);
    } else {
      this.formData.image = '';
    }
  }

  handleFormSubmit(evt) {
    evt.preventDefault();
    const newDeed = {...this.formData};
    const date = new Date();
    newDeed.done = false;
    newDeed.createdAt = date.toLocaleString();
    newDeed.key = date.getTime();
    this.props.add(newDeed);
    this.clearFormData();
    evt.target.reset();
    this.setState((state) => ({ redirect: true }));
  }
  render() {
    return ( this.state.redirect ?
      <Navigate to="/" /> :
      <section>
        <h1>Создание нового дела</h1>
        <form onSubmit={this.handleFormSubmit}>
          <div className="field">
            <label className="label">Заголовок</label>
            <div className="control">
              <input
                type="text"
                className="input"
                onChange={this.handleTitleChange}
              />
            </div>
          </div>
          <div className="field">
            <label className="label">Примечание</label>
            <div className="control">
              <textarea
                type="text"
                className="textarea"
                onChange={this.handleDescChange}
              />
            </div>
          </div>
          <div className="field">
            <div className="file">
              <label className="file-label">
                <input
                  type="file"
                  accept="image/*"
                  className="file-input"
                  onChange={this.handleImageChange}
                />
                <span className="file-cta">
                  <span className="file-label">
                    Графическая иллюстрация...
                  </span>
                </span>
              </label>
            </div>
          </div>
          <div className="field is-grouped is-grouped-right">
            <div className="control">
              <button
                type="reset"
                className="button is-link is-light"
              >
                Reset
              </button>
            </div>
            <div className="control">
              <button
                type="submit"
                className="button is-primary"
              >
                Create
              </button>
            </div>
          </div>
        </form>
      </section>
    );
  }
}

export default TodoAdd;
