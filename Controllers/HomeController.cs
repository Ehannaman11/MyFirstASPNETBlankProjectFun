using Microsoft.AspNetCore.Mvc;

namespace MyFirstASPNETBlankProjectFun.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
        public IActionResult HireMe()
        {
            return View();
        }
    }
}
