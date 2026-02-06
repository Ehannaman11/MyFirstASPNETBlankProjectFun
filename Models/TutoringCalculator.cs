namespace MyFirstASPNETBlankProjectFun.Models
{
    public class TutoringCalculator
    {
        public decimal HoursNeeded { get; set; }
        public decimal HourlyRate { get; set; }
        public decimal TotalCost { get; set; }

        public TutoringCalculator()
        {
            
            HourlyRate = 25.00m;
        }

        public void CalculateTotal()
        {
            TotalCost = HoursNeeded * HourlyRate;
        }
    }
}