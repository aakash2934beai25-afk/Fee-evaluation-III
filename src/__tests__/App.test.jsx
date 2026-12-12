import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
jest.mock('../components/QuoteWidget', () => ({ QuoteWidget: () => null }));
test('protected dashboard redirects to sign in', () => { render(<MemoryRouter initialEntries={['/dashboard']}><App/></MemoryRouter>); expect(screen.getByText('Account Authentication')).toBeInTheDocument(); });
test('dashboard adds, completes, filters and deletes a routine', () => {
 localStorage.setItem('app_user', JSON.stringify({name:'Demo',email:'demo@example.com'}));
 render(<MemoryRouter initialEntries={['/dashboard']}><App/></MemoryRouter>);
 fireEvent.change(screen.getByLabelText('Routine Description'),{target:{value:'Read'}});
 fireEvent.click(screen.getByRole('button',{name:'Add Routine'}));
 const table=screen.getByRole('table');
 expect(within(table).getByText('Read')).toBeInTheDocument();
 fireEvent.click(within(table).getByRole('button',{name:'Complete'}));
 expect(within(table).getByText('Completed')).toBeInTheDocument();
 expect(screen.getByText('100%')).toBeInTheDocument();
 fireEvent.change(screen.getByPlaceholderText('Search by name...'),{target:{value:'Other'}});
 expect(within(table).queryByText('Read')).not.toBeInTheDocument();
 fireEvent.change(screen.getByPlaceholderText('Search by name...'),{target:{value:''}});
 fireEvent.click(within(table).getByRole('button',{name:'Delete Read'}));
 expect(within(table).queryByText('Read')).not.toBeInTheDocument();
 expect(JSON.parse(localStorage.getItem('app_habits_demo@example.com'))).toEqual([]);
});


test('routine remains saved after reload', () => {
  localStorage.setItem(
    'app_user',
    JSON.stringify({
      name: 'Demo',
      email: 'demo@example.com'
    })
  );

  const { unmount } = render(
    <MemoryRouter initialEntries={['/dashboard']}>
      <App />
    </MemoryRouter>
  );

  fireEvent.change(
    screen.getByLabelText('Routine Description'),
    { target: { value: 'Study React' } }
  );

  fireEvent.click(
    screen.getByRole('button', { name: 'Add Routine' })
  );

  unmount();

  render(
    <MemoryRouter initialEntries={['/dashboard']}>
      <App />
    </MemoryRouter>
  );

  expect(
    within(screen.getByRole('table')).getByText('Study React')
  ).toBeInTheDocument();
});

test('weekly matrix updates habit progress', () => {
  localStorage.setItem(
    'app_user',
    JSON.stringify({
      name: 'Demo',
      email: 'demo@example.com'
    })
  );

  localStorage.setItem(
    'app_habits_demo@example.com',
    JSON.stringify([
      {
        id: 1,
        name: 'Study React',
        category: 'Technical',
        target: 'Daily',
        completed: false,
        streak: 0,
        weeklyProgress: Array(7).fill(false)
      }
    ])
  );

  render(
    <MemoryRouter initialEntries={['/dashboard/grid']}>
      <App />
    </MemoryRouter>
  );

  const button = screen.getByRole('button', {
    name: 'Study React Mon'
  });

  fireEvent.click(button);

  expect(button).toHaveAttribute('aria-pressed', 'true');
});