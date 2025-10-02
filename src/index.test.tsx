import { MemoryRouter } from 'react-router';
import { render } from '@testing-library/react';
import { useLocation } from 'react-router-dom';


const renderComponent = (
  params: { url: string } = {
    url: '/'
  }
) => {
  return render(
    <MemoryRouter initialEntries={[params.url]}>
      <TestComponent />
    </MemoryRouter>
  );
};

const TestComponent = () => {
  const location = useLocation();

  return <div>Hello from test</div>
}


describe('My problem', () => {

  it('renders without error', () => {
    const { container, debug } = renderComponent({
      url: '/'
    });
    debug();

    expect(container.querySelector('.browserInterstitial')).toBeTruthy();
  });

});
