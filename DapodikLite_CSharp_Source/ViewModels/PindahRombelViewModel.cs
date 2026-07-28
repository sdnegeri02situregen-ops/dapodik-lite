using System;
using System.Collections.ObjectModel;
using System.Linq;
using System.Threading.Tasks;
using System.Windows.Input;
using DapodikLite.Models;
using DapodikLite.Data;
using Microsoft.EntityFrameworkCore;
using CommunityToolkit.Mvvm.ComponentModel; // Using MVVM Toolkit for ease
using CommunityToolkit.Mvvm.Input;

namespace DapodikLite.ViewModels
{
    public class PindahRombelViewModel : ObservableObject
    {
        private readonly DapodikContext _context;

        public ObservableCollection<Rombel> AvailableRombels { get; set; }
        public ObservableCollection<Student> SourceStudents { get; set; }
        public ObservableCollection<Student> SelectedStudents { get; set; }

        private Rombel _sourceRombel;
        public Rombel SourceRombel
        {
            get => _sourceRombel;
            set
            {
                SetProperty(ref _sourceRombel, value);
                LoadSourceStudentsCommand.Execute(null);
            }
        }

        private Rombel _targetRombel;
        public Rombel TargetRombel
        {
            get => _targetRombel;
            set => SetProperty(ref _targetRombel, value);
        }

        public IAsyncRelayCommand LoadRombelsCommand { get; }
        public IAsyncRelayCommand LoadSourceStudentsCommand { get; }
        public IAsyncRelayCommand MoveStudentsCommand { get; }

        public PindahRombelViewModel()
        {
            _context = new DapodikContext();
            AvailableRombels = new ObservableCollection<Rombel>();
            SourceStudents = new ObservableCollection<Student>();
            SelectedStudents = new ObservableCollection<Student>();

            LoadRombelsCommand = new AsyncRelayCommand(LoadRombelsAsync);
            LoadSourceStudentsCommand = new AsyncRelayCommand(LoadSourceStudentsAsync);
            MoveStudentsCommand = new AsyncRelayCommand(MoveStudentsAsync);
        }

        private async Task LoadRombelsAsync()
        {
            var rombels = await _context.Rombels.OrderBy(r => r.Name).ToListAsync();
            AvailableRombels.Clear();
            foreach (var r in rombels)
            {
                AvailableRombels.Add(r);
            }
        }

        private async Task LoadSourceStudentsAsync()
        {
            SourceStudents.Clear();
            if (SourceRombel != null)
            {
                var students = await _context.Students
                                       .Where(s => s.RombelId == SourceRombel.Id)
                                       .OrderBy(s => s.Name)
                                       .ToListAsync();
                
                foreach (var s in students)
                {
                    SourceStudents.Add(s);
                }
            }
            else
            {
                // Unassigned
                var students = await _context.Students
                                       .Where(s => s.RombelId == null)
                                       .OrderBy(s => s.Name)
                                       .ToListAsync();
                foreach (var s in students)
                {
                    SourceStudents.Add(s);
                }
            }
        }

        private async Task MoveStudentsAsync()
        {
            if (TargetRombel == null || !SelectedStudents.Any()) return;

            // Optional: Validasi kapasitas
            var currentCount = await _context.Students.CountAsync(s => s.RombelId == TargetRombel.Id);
            if (currentCount + SelectedStudents.Count > TargetRombel.Capacity)
            {
                // Handle kapasitas penuh logic (lempar exception atau tampilkan UI message)
                throw new Exception("Kapasitas rombel tidak mencukupi.");
            }

            foreach (var student in SelectedStudents)
            {
                student.RombelId = TargetRombel.Id;
                _context.Entry(student).State = EntityState.Modified;
            }

            await _context.SaveChangesAsync();
            
            SelectedStudents.Clear();
            await LoadSourceStudentsAsync(); // Reload
        }
    }
}
