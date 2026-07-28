using System;
using System.Threading.Tasks;
using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using DapodikLite.Models;
using DapodikLite.Data;
using System.Windows;

namespace DapodikLite.ViewModels
{
    public class InputSiswaViewModel : ObservableObject
    {
        private readonly DapodikContext _context;

        private string _nama;
        public string Nama { get => _nama; set => SetProperty(ref _nama, value); }

        private string _nisn;
        public string Nisn { get => _nisn; set => SetProperty(ref _nisn, value); }

        private string _nik;
        public string Nik { get => _nik; set => SetProperty(ref _nik, value); }

        private string _jenisKelamin;
        public string JenisKelamin { get => _jenisKelamin; set => SetProperty(ref _jenisKelamin, value); }

        private string _tempatLahir;
        public string TempatLahir { get => _tempatLahir; set => SetProperty(ref _tempatLahir, value); }

        private DateTime _tanggalLahir = DateTime.Now;
        public DateTime TanggalLahir { get => _tanggalLahir; set => SetProperty(ref _tanggalLahir, value); }

        private string _motherName;
        public string MotherName { get => _motherName; set => SetProperty(ref _motherName, value); }

        private string _religion = "Islam";
        public string Religion { get => _religion; set => SetProperty(ref _religion, value); }

        private string _citizenship = "Indonesia";
        public string Citizenship { get => _citizenship; set => SetProperty(ref _citizenship, value); }

        private string _address;
        public string Address { get => _address; set => SetProperty(ref _address, value); }

        private string _village;
        public string Village { get => _village; set => SetProperty(ref _village, value); }

        private string _province;
        public string Province { get => _province; set => SetProperty(ref _province, value); }

        private string _city;
        public string City { get => _city; set => SetProperty(ref _city, value); }

        private string _district;
        public string District { get => _district; set => SetProperty(ref _district, value); }

        private string _tingkat = "1";
        public string Tingkat { get => _tingkat; set => SetProperty(ref _tingkat, value); }

        private Guid? _rombelId;
        public Guid? RombelId { get => _rombelId; set => SetProperty(ref _rombelId, value); }

        public IAsyncRelayCommand SaveCommand { get; }

        public InputSiswaViewModel()
        {
            _context = new DapodikContext();
            SaveCommand = new AsyncRelayCommand(SaveAsync);
        }

        private async Task SaveAsync()
        {
            try
            {
                if (string.IsNullOrWhiteSpace(Nama) || string.IsNullOrWhiteSpace(Nisn))
                {
                    MessageBox.Show("Nama dan NISN wajib diisi!");
                    return;
                }

                // 1. Buat Objek Siswa Baru
                var newStudent = new Student
                {
                    Id = Guid.NewGuid(), // Dapodik menggunakan UUID
                    Name = Nama,
                    Nisn = Nisn,
                    Nik = Nik,
                    Gender = JenisKelamin,
                    PlaceOfBirth = TempatLahir,
                    DateOfBirth = TanggalLahir,
                    MotherName = MotherName,
                    Religion = Religion,
                    Citizenship = Citizenship,
                    Address = Address,
                    Village = Village,
                    Province = Province,
                    City = City,
                    District = District,
                    Tingkat = Tingkat,
                    RombelId = RombelId
                };
                
                // 2. Tambahkan ke Context EF Core
                _context.Students.Add(newStudent);
                
                // 3. Simpan langsung ke PostgreSQL (Sinkron Otomatis ke Database Lokal Dapodik)
                await _context.SaveChangesAsync();
                
                MessageBox.Show("Data siswa berhasil ditambahkan dan disinkronisasi ke Dapodik!");
                
                // Reset Form
                Nama = string.Empty;
                Nisn = string.Empty;
                Nik = string.Empty;
                JenisKelamin = string.Empty;
                TempatLahir = string.Empty;
                Tingkat = "1";
                TanggalLahir = DateTime.Now;
                MotherName = string.Empty;
                Religion = "Islam";
                Citizenship = "Indonesia";
                Address = string.Empty;
                Village = string.Empty;
                Province = string.Empty;
                City = string.Empty;
                District = string.Empty;
                RombelId = null;
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Gagal menyimpan data: {ex.Message}");
            }
        }
    }
}
