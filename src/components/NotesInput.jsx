import React from 'react';
import PropTypes from 'prop-types';
import LocaleContext from '../contexts/LocaleContext';
import translations from '../utils/translations';

class NotesInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: '',
      body: '',
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyInputEventHandler = this.onBodyInputEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    this.setState(() => {
      return {
        title: event.target.value,
      };
    });
  }

  onBodyInputEventHandler(event) {
    this.setState(() => {
      return {
        body: event.target.innerHTML,
      };
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    this.props.addNote(this.state);
  }

  render() {
    return (
      <LocaleContext.Consumer>
        {(localeContext) => {
          const t = (key) => translations[localeContext.locale][key] || key;
          
          return (
            <div className="add-new-page">
              <form className="add-new-page__input" onSubmit={this.onSubmitEventHandler}>
                <input
                  className="add-new-page__input__title"
                  type="text"
                  placeholder={t('noteTitlePlaceholder')}
                  value={this.state.title}
                  onChange={this.onTitleChangeEventHandler}
                  required
                />
                <div
                  className="add-new-page__input__body"
                  data-placeholder={t('noteBodyPlaceholder')}
                  contentEditable
                  onInput={this.onBodyInputEventHandler}
                />
                <button className="notes-input__submit" type="submit">
                  {t('saveNote') || 'Save Note'}
                </button>
              </form>
            </div>
          );
        }}
      </LocaleContext.Consumer>
    );
  }
}

NotesInput.propTypes = {
  addNote: PropTypes.func.isRequired,
};

export default NotesInput;