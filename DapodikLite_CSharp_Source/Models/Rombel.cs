using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DapodikLite.Models
{
    [Table("rombongan_belajar")]
    public class Rombel
    {
        [Key]
        [Column("rombongan_belajar_id")]
        public Guid Id { get; set; }

        [Column("nama")]
        public string Name { get; set; }

        [Column("tingkat_pendidikan_id")]
        public string Tingkat { get; set; }

        [Column("wali_kelas")]
        public string WaliKelas { get; set; }

        [Column("kapasitas")]
        public int Capacity { get; set; }

        public ICollection<Student> Students { get; set; }
    }
}
