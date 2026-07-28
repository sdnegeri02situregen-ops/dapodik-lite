using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;

namespace DapodikLite.ViewModels
{
    public class MainViewModel : ObservableObject
    {
        private ObservableObject _currentView;
        public ObservableObject CurrentView
        {
            get => _currentView;
            set => SetProperty(ref _currentView, value);
        }

        public ICommand NavigateToPindahRombelCommand { get; }
        public ICommand NavigateToInputSiswaCommand { get; }

        public MainViewModel()
        {
            // Default view
            CurrentView = new PindahRombelViewModel();

            NavigateToPindahRombelCommand = new RelayCommand(() => 
            {
                CurrentView = new PindahRombelViewModel();
            });

            NavigateToInputSiswaCommand = new RelayCommand(() => 
            {
                CurrentView = new InputSiswaViewModel();
            });
        }
    }
}
