using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DapodikLite.Models
{
    [Table("peserta_didik")]
    public class Student
    {
        [Key]
        [Column("peserta_didik_id")]
        public Guid Id { get; set; }

        [Column("nisn")]
        public string Nisn { get; set; }

        [Column("nik")]
        public string Nik { get; set; }

        [Column("nama")]
        public string Name { get; set; }

        [Column("jenis_kelamin")]
        public string Gender { get; set; }

        [Column("tempat_lahir")]
        public string PlaceOfBirth { get; set; }

        [Column("tanggal_lahir")]
        public DateTime DateOfBirth { get; set; }

        [Column("nama_ibu_kandung")]
        public string MotherName { get; set; }

        [Column("agama_id")]
        public string Religion { get; set; }

        [Column("kewarganegaraan")]
        public string Citizenship { get; set; }

        [Column("alamat_jalan")]
        public string Address { get; set; }

        [Column("desa_kelurahan")]
        public string Village { get; set; }

        [Column("kode_wilayah")]
        public string Province { get; set; }

        [Column("kabupaten_kota")]
        public string City { get; set; }

        [Column("kecamatan")]
        public string District { get; set; }

        [Column("tingkat_pendidikan_id")]
        public string Tingkat { get; set; }

        [Column("rombongan_belajar_id")]
        public Guid? RombelId { get; set; }

        [ForeignKey("RombelId")]
        public Rombel Rombel { get; set; }
    }
}
