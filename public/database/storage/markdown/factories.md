# Factories

အခုပြောပြမယ့် အကြောင်းအရာတွေနဲ့ ပတ်သတ်ပြီး အသေးစိပ်လေ့လာချင်ရင် Laravel Documentation ရဲ့ Eloquent ORM အောက်က Factories မှာ သွားဖတ်လို့ရပါတယ်။ ဒီမှာကတော့ ကျွန်တော်နားလည်သလောက် ပြန်လည် ဘာသာပြန် ဝေမျှသွားပေးသွားမှာဖြစ်ပါတယ်။ ဒါ့အပြင် Documentation ကဥပမာတွေလဲ ပါဝင်ပါတယ်။

ကဲ အပိုအလိုတွေ မပြောတော့ဘူး။ စပြီးလေ့လာကြမယ်။

အော်ဒါပေမဲ့ Factory အကြောင်းတွေမစခင်သိထားသင့်တာလေးတွေတော့ရှိတယ်။ အသေးစိပ်တော့မပြောပြတော့ဘူး။

ပထမ တစ်ခုက Model - ဥပမာ User Model၊ သူ့ကို user တစ်ယောက်ရဲ့ အချက်အလက်တွေသိမ်းတဲ့ database အတွက် ဒီဇိုင်းပုံကြမ်းတစ်ခုလို့ အလွယ်မှတ်လိုက်။ **သူကတကယ့် user အစစ် တစ်ယောက် တော့မဟုတ်ဘူး။ user တစ်ယောက်မှာ ဘာတွေရှိရမယ်၊ ဒီ user ကဟို model လေးနဲ့လဲ သက်ဆိုင်တယ်နော် (Relationships)။ စတဲ့ ဒီဇိုင်းပုံကြမ်းတစ်ခုသပ်သပ်ပဲ။** နောက်တစ်ခု database ရဲ့ ကိုယ်စားလှယ်လို့လဲမှတ်လို့ရတယ်။ database ထဲ user တစ်ယောက်ထည့်တဲ့အခါ INSERT ဆိုပြီးသွားသိမ်းနေရာမလိုပဲ Model ရဲ့ static method ကနေတစ်ဆင့် ထည့်လိုက်လို့ရတယ်။ `User::create(['name' => 'test']);` ဒီလိုပေါ့။

**Instance** ကရောဘာလဲ? - သူက Model ကို အသုံးပြုပြီး တည်ဆောက်လိုက်တဲ့ $user object စစ်စစ်။ ဘာကွာလဲ? ဝေးကွာသွားတာ။ စတာ။ လူ ဆိုတဲ့ Model ရှိတယ်။
လူမှာ နာမည်ရှိရမယ်၊ အသက်ရှိရမယ်၊ ရည်းစားရှိရမယ် (မရှိရင်ပြန်တော့)၊ စတာပါ။ စသဖြင့် လူဆိုတဲ့ Model ရှိတယ်။ မင်း လူတစ်ယောက် ဖန်တီးချင်ရင် ငါ့ဆီမှာ သတ်မှတ်ထားတဲ့အတိုင်း ဖန်တီးရမယ်။ အဲ့တော့ နာမည်မောင်မောင်၊ အသက် ၁၅၊ သီတာနဲ့ရည်းစားဖြစ်(Relationships) ဆိုပြီးတော့ လူ ဆိုတဲ့ Model ကြီးကို အခြေခံပြီး မောင်မောင့် ဖန်တီးလိုက်တယ်။ မောင်မောင်သည် တကယ်တည်ရှိနေတဲ့ လူဖြစ်သွားပြီ။ မောင်မောင် တစ်ယောက်ကို User Model Instance လို့ခေါ်ပါတယ်။ အဲ့ဒါကိုမှာ မောင်မောင့်လို တခြားလူတွေအများကြီးစုထားရင်တော့ collection ပေါ့ဗျာ။ ဆက်သွားရင် လိုရင်းမရောက်တော့ဘူး။

နောက်တစ်ခုက Seeder - Seeder ကို Factory ဆိုတဲ့ စက်ရုံမှာလုပ်တဲ့ အလုပ်သမားတွေလို့ပဲ အလွယ်မှတ်ပါ။ Factory က သတ်မှတ်ထားတဲ့အတိုင်း seeder က database ထဲသွားထည့်ပေးတာပါ။ ဒီလောက်ဆို Factory ကို သွားကြမယ်။

# Factory ကဘာလဲ?

Factory ဆိုတာ အလွယ်ဘာသာပြန်ရင် စက်ရုံပေါ့။ ဟုတ်တယ်မလား။ data နမူနာတွေထုပ်ပေးတဲ့ စက်ရုံကြီး။ ဒီလောက်ဆိုလုံလောက်ပြီ။ ဆက်တွေးရင် ခေါင်းမူးမယ် ရပ်လိုက်ပါ။

Laravel ကို စသွင်းလိုက်တာနဲ့ User Model တစ်ပါတည်းပါလာပြီး၊ UserFactory ပါ တစ်ပါတည်းပါလာပါတယ်။ ရှာကြည့်ချင်ရင် database folder ထဲက Factories ထဲမှာရှိတယ်။ သူ့ code က ဒီလိုပါ -

```php
namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\User>
 */
class UserFactory extends Factory
{
    /**
     * The current password being used by the factory.
     */
    protected static ?string $password;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'email_verified_at' => now(),
            'password' => static::$password ??= Hash::make('password'),
            'remember_token' => Str::random(10),
        ];
    }

    /**
     * Indicate that the model's email address should be unverified.
     */
    public function unverified(): static
    {
        return $this->state(fn (array $attributes) => [
            'email_verified_at' => null,
        ]);
    }
}
```

ကုဒ်ကို သေချာဖတ်ကြည့်ရင် `Factory` ဆိုတဲ့ Base class ကို extend လုပ်ထားပြီးတော့ `definition()` ဆိုတဲ့ method တစ်ခုကို သတ်မှတ်ပေးထားတွေ့ပါလိမ့်မယ်။ ဒီ factory ကနေဘာ‌ပြန်ပေးလဲဆိုတော့ အဲ့ `definition()` method ထဲကနေ return ပြန်ထားတဲ့ array ထဲက attributes တန်ဖိုးတွေ ပြန်ပေးတာပါ။ `fake()` ဆိုတာကတော့ Faker PHP Library ကပါ။ သူက random ဒေတာ နမူနာတွေကိုထုပ်ပေးပါတယ်။ ဒီမှာဆို သူက User Model အတွက် နမူနာ random data တွေကို return ပြန်ပေးထားပါတယ်။

# Model Factory တစ်ခုဘယ်လိုလုပ်မလဲ?

သင်က Model တစ်ခုစဆောက်ကတည်းက **-f** လေးကိုသုံးခဲ့ရင် အဲ့ဒီ့ Model အတွက် Factory ကို အလိုလျောက် ဆောက်ပေးသွားမှာ။ အဲ့ဒီခါကြရင်လဲ Model နာမည်နောက်မှာ ~Factory ဆိုတာလေးထည့်ပြီး ဆောက်ပေးသွားမှာဖြစ်တယ်။ ဥပမာ သင်က **php artisan make:model Post -f** ဆိုပြီး ဆောက်ခဲ့ရင် PostFactory ကိုအလိုလျောက် တည်ဆောက်ပေးသွားမှာပါ။ ကိုယ်တိုင် Factory တစ်ခုဆောက်ချင်ရင် **php artisan make:factory SomethingFactory** ဆိုပြီးဆောက်လိုက်လို့ရပါတယ်။ နာမည်က ကြိုက်သလိုပေးလို့ရတယ်ဆိုပေမဲ့ အစ စာလုံးတွေကို အကြီးရေးပေးပါ။ Capital Camel Case ပေါ့။ ဘာလို့လဲ? ။ **php artisan make:factory SomethingFactory** လို့ ဆောက်ပြီးတာနဲ့ `HasFactory` trait ကနေထောက်ပံ့ပေးထားတဲ့ static `::factory()` method ကို လှမ်းသုံးလို့ရသွားပြီ။ ဘာကြီးလဲဆိုပြီး အရမ်းမတွေးနဲ့ ဆရာကြီးရဲ့! ဒီလိုမျိုးခေါ်သုံးတာကိုပြောတာ `User::factory()` ။ သင်က `User::factory()` လို့ ခေါ်လိုက်တဲ့အခါ `factory()` method က အဲ့ဒီ User model ရဲ့ Factory class ကိုသွားရှာတယ်။ Google Map သုံးပြီးသွားရှာတာတော့မဟုတ်ဘူးပေါ့။ ဘယ်လိုရှာလဲဆိုတော့ အရင်ဆုံး `database\Factories` namespace အောက်မှာ သွားရှာပါတယ်။ သတ်မှတ်ချက်တော့ရှိတာပေါ့။ ပထမတစ်ခုက Factory ရဲ့ နာမည် **အစ** မှာသက်ဆိုင်ရာ model name ပါရမယ်။ အဲ့ဒါအပြင် သူ့နောက်ကနေ Factory ဆိုတာလေးပါ ပါရမယ်။ **အစစာလုံးအကြီးနော်!**။ ဒီလို -

`User::factory()` => User Model ဖြစ်လို့ User ဆိုတာနဲ့ စရပါမယ်။ ပြီးတော့ နောက်ဆက် Factory ပါရမယ်ဆိုတော့။ သူရှာမဲ့ Factory name က `UserFactory.php` ဖြစ်သွားတာပေါ့။

ရှုပ်ပါတယ်ဗျာ Factory သုံးမယ်ဆို -f နဲ့ တစ်ခါထည်းဆောက်လိုက်။ စတာပါ။ ဆက်ပြောပြမယ်။

ဒီလိုဗျာ ကျွန်တော်တို့ project မှာ Customer, Supplier တို့ စသဖြင့်ပါတယ်ပေါ့ဗျာ၊ သို့ပေမဲ့ users table တစ်ခုထဲကိုပဲသုံးတယ်ပဲထားပါတော့၊ အဲ့ခါကြရင် Customer တွက် model factory တစ်ခုဆောက်လိုက်တယ် CustomerFactory.php ဆိုတဲ့နာမည်နဲ့ပေါ့။ ဒီလိုအခြေအနေမှာ `::factory()` ဆိုတာလေးက Customer ရဲ့ Factory ကိုတွေ့မှာမဟုတ်တော့ဘူး။ မပူနဲ့ အဲ့လိုအခြေအနေကြရင် နည်းလမ်းနှစ်ခုရှိတယ်။ ပထမတစ်ခုက သင့် Model class ပေါ်မှာ `UseFactory()` ဆိုတဲ့ attribute လေးကြေညာပေးလိုက် ဒီလို -

```php
use Illuminate\Database\Eloquent\Attributes\UseFactory; // ဒါက UseFactory Attribute ပါ။
use Database\Factories\Administration\FlightFactory; // ဒါက သုံးစေချင်တဲ့ Factory ကို use လုပ်ထားတာပါ။

#[UseFactory(FlightFactory::class)] // ဒီ Model အတွက် FlightFactory::class ကိုသုံးပေးပါလို့ပြောလိုက်တာ။
class Flight extends Model
{
    // ...
}
```

နောက်တစ်နည်းကတော့ User Model ထဲမှာတင် `newFactory()` method နဲ့ override လုပ်ပြီး ဘယ် Factory ကိုသုံးပေးပါလို့ ကြေညာလိုက်တာပါ။
ဒီလို -

```php
use Database\Factories\Administration\FlightFactory;

/**
 * Create a new factory instance for the model.
 */
protected static function newFactory()
{
    return FlightFactory::new();
}
```

ပြီးသွားရင် Factory Class မှာလဲ ဘယ် Model ကိုသုံးမလဲဆိုတာ သွားသတ်မှတ်ရမယ်။ ဒီလို -

```php
use App\Administration\Flight;
use Illuminate\Database\Eloquent\Factories\Attributes\UseModel;
use Illuminate\Database\Eloquent\Factories\Factory;

#[UseModel(Flight::class)]
class FlightFactory extends Factory
{
    // ...
}
```

အပေါ်ကပြောတာတွေက သူ့ရဲ့ Naming Convention အတိုင်းမလုပ်တဲ့အခါမှသာ manual လိုက်ညှိရမှာပါ။

# Factory State

User တစ်ယောက်မှာ name, email, password စတာတွေကို တစ်ယောက်စီကို နမူနာဒေတာ တစ်ခုဆီ ထည့်ပေးလိုက်လို့ရပါတယ်။

```php
return [
    'name' => fake()->name(),
]
```

အပေါ်က ကုဒ်ကို `User::factory()->count(2)->make()` လို့ seeder မှာ ခေါ်လိုက်ရင် -

- user-a = aung aung
- user-b = min min

ဆိုပြီး random အနေနဲ့ ထွက်လာမှာပါ။ အကယ်၍ user role ကို သတ်မှတ်ချင်ရင်ရော

```php
return [
    'name' => fake()->name(),
    'role' => 'admin',
]
```

ဒီကုဒ်ကိုသာ ခေါ်လိုက်ရင် -

- user-a
  - name = aung aung
  - role = admin

- user-b
  - name = min min
  - role = admin

အခုလိုမျိုး ထွက်လာမှာပါ။ ဘာထူးခြားလို့လဲ။ အရမ်းကြီးတော့မထူးခြားပါဘူး၊ သင်က အခု 100 လောက်ထုပ်လိုက်ရင် admin ကြီးပဲ အယောက်တစ်ရာ ထွက်လာမှာလေးပဲ ထူးခြားသွားတာပါ။

ဒါဆို admin ကို 3 ယောက်လောက်ပဲ ထုပ်မှာ၊ customer ကိုတော့ အယောက် 20 လောက်ထုပ်မယ်။ ရပါ့မလား။ လုံးဝရပါတယ်။

ဒါကို Laravel ရဲ့ Factory base class ကနေ ထောက်ပံ့ပေးထားတဲ့ `state()` method ကိုအသုံးပြုပြီး လုပ်လို့ရပါတယ်။ ဒါကြောင့် admin state တွက် `admin()` ဆိုတဲ့ method တစ်ခု `definition()` method အောက်မှာကြေညာလိုက်မယ်။ ပြီးရင် `state()` method ကို သုံးလိုက်ရုံပါပဲ။

`state()` method က closure function (အမည်မသိ function) တစ်ခုကို လက်ခံတယ်။ အဲ့ closure function က **factory အတွက် သတ်မှတ်ပေးထားတဲ့ attributes တွေပါဝင်တဲ့ array တစ်ခုကို ယူပေးပါတယ်**။ အဲ့ closure function ထဲမှာတော့ ပြန်ပြင်ချင်တဲ့ attributes တွေကို array တစ်ခုနဲ့ ပြန်ပေးရမယ်။ ဥပမာလေးကို ကြည့်လိုက်ပါ -

```php
use Illuminate\Database\Eloquent\Factories\Factory;

public function definition(): array
{
    return [
        'name' => fake()->name(),
        'email' => fake()->unique()->safeEmail(),
        'password' => static::$password ??= Hash::make('password'),
        'role' => 'customer', // Default အနေနဲ့ customer လို့ပေးထားမယ်။
    ];
}
/**
 * Indicate that the user is admin.
 */
public function admin(): Factory
{
    return $this->state(function (array $attributes) {
        return [
            'role' => 'admin',
        ];
    });
}
```

ဒီမှာ `admin()` နောက်က `: Factory` လေးကိုသတိထားကြည့်ပါ။ သူက PHP ရဲ့ return type ကြေညာထားတာပါ။ ဆိုလိုတာက `admin()` ကို ခေါ်ရင် Factory instance တစ်ခုပြန်ပေးမှာလို့ ပြောတာပါ။ မဖြစ်မနေထည့်ရမှာတော့မဟုတ်ပါဘူး။ ဒီတိုင်းစာပြန်စီနေရင်းတွေ့လို့ပါ။ ဟဲဟဲ။ ဆက်သွားမယ်။

ဒီတစ်ခါ `User::factory()->admin()->count(3)->make();` ဆိုရင် admin user သုံးယောက်သီးသန့်ထုပ်ပေးပါလိမ့်မယ်။ ဒီနေရာမှာ အပိုထပ်စောင်းအနေနဲ့ `make()` နဲ့ `crete()` ကမတူပါဘူး။ `make()` သည် memmory ပေါ်မှာပဲ ခဏတာသိမ်းပေးမှာပါ။ database ထဲတန်းထည့်ချင်ရင်တော့ `create()` ကိုသုံးပါ။

```php
    $admin_users = User::factory()->admin()->count(3)->make(); // $admin_users ဆိုတဲ့ var ထဲပဲ သိမ်းထားမှာပါ။

    User::factory()->admin()->count(3)->create(); // Database ထဲတန်းထည့်မှာပါ။
```

နောက်တစ်ခုအနေနဲ့ state တွေကို ချိတ်ဆက်ပြီး အသုံးပြုသွားလို့ရပါသေးတယ်။ ဥပမာ သင်က suspend ဆိုတဲ့ state တစ်ခုသတ်မှတ်ထားသေးတယ်ဆိုရင် -

`User::factory()->admin()->suspend()->count(3)->make();`

ဒါဆိုရင် suspend ဖစ်နေတဲ့ admin သုံးယောက်ထွက်လာမှာပါ။

# "Trashed" State

တစ်ခါတစ်လေ ကျွန်တော်တို့ migration မှာ soft delete လုပ်ဆောင်ချက်ကို ထည့်သွင်းထားတာမျိုး ရှိတတ်တယ်။ အဲ့ခါကြရင်လဲ သက်ဆိုင်ရာ Model အတွက် soft delete လုပ်ပြီးသား random နမူနာ ဒေတာ ထည့်ပေးလို့လဲ ရသေးတယ်။ အောက်က ပုံစံအတိုင်းပေါ့ -

```php
use App\Models\User;

$user = User::factory()->trashed()->create();
```

# Factory Callbacks

ဒီနေရာမှာ Callback Function ကို အခြေအနေတစ်ခုခု ဖြစ်လာတဲ့အခါမှ ပြန်ခေါ်ပြီး အလုပ်လုပ်ခိုင်းမယ့် Function လို့ အလွယ်မှတ်လိုက်ပါမယ်။

မျက်လုံးထဲမြင်ယောင်ကြည့်ဗျာ။ ကျွန်တော် table ဆွဲရမှာပျင်းလို့။ user နဲ့ profile ဆိုပြီး table နှစ်ခုရှိတယ်။ user တစ်ယောက်မှာ profile တစ်ခုပဲရှိရမယ်၊ profile တစ်ခုကလဲ user တစ်ယောက်နဲ့ပဲသက်ဆိုင်တယ်။ user table ထဲမှာ name, email, password ပဲရှိတယ်။ profile table ထဲမှာ bio, phone, address ဆိုပြီးရှိတယ်။ user တစ်ယောက်အတွက် factory ကနေ data နမူနာထည့်တဲ့အခါကြရင် user ကိုထည့်ပြီးတာနဲ့ အဲ့ user ရဲ့ profile ထဲကိုပါ နမူနာ data တွေထည့်ချင်တယ်။ အဲ့တော့ အပေါ်မှာပြောခဲ့တာကို နှိုင်းယှဉ်ပြောရရင် user ထဲ data ထည့်ပြီးသွားတော့မှ profile ထဲကို ထည့်ခိုင်းမှာ ဖြစ်လို့ callback function တွေကို သုံးရပါတော့မယ်။

ဒါကြောင့် Model တစ်ခု `make()` ပြုလုပ်ပြီးတဲ့အခါ သို့မဟုတ်၊ `create()` ဖန်တီးပြီးတဲ့အခါ၊ အလုပ်တစ်ခုခုကို လုပ်ဆောင်ဖို့ `afterMaking()` နဲ့ `afterCreating()` စတဲ့ factory callbacks တွေကိုသုံးလို့ရတယ်။ အရင်ဆုံး Factory Class ထဲမှာ `configure()` ဆိုတဲ့ method တစ်ခု သတ်မှတ်ရမယ်။ ပြီးရင် သူ့အထဲမှာ စောနက methods တွေကို အသုံးပြုလိုရပါတယ်။ Factory class စအလုပ်လုပ်တာနဲ့ Laravel ကနေ `configure()` method ကို အလိုလျောက် လှမ်းခေါ်မှာပါ။

```php
namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class UserFactory extends Factory
{
    /**
     * Configure the model factory.
     */
    public function configure(): static
    {
        return $this->afterMaking(function (User $user) {
            $user->profile()->create([
                'bio' => fake()->blabla(),
            ])
        })
    }

    // ...
}
```

factory callbacks တွေကို `configure()` method ထဲမှာအပြင် state method ထဲမှာလဲ သတ်မှတ်လို့ရပါသေးတယ်။ အခြေအနေတစ်ခုပေါ်မူတည်ပြီး ဆက်လုပ်ရမဲ့ လုပ်ဆောင်ချက်တွေ သတ်မှတ်ဖို့ပေါ့။

```php
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * Indicate that the user is suspended.
 */
public function suspended(): Factory
{
    return $this->state(function (array $attributes) {
        return [
            'account_status' => 'suspended',
        ];
    })->afterMaking(function (User $user) {
        // ...
    })->afterCreating(function (User $user) {
        // ...
    });
}
```

# Creating Models Using Factories

Factory မှာတော့ attributes တွေသတ်မှတ်ပီးသွားပါပြီ။ model တွေဘယ်လိုလုပ်မလဲ? တကယ်ဘယ်လိုဖန်တီးမလဲ? database ထဲဘယ်လိုထည့်မလဲ? `::factory()` ဆိုတာကြီးကို ဘယ်လိုသုံးမလဲ? စတဲ့မေးခွန်းတွေအတွက် အဖြေက ကျနော် အပေါ်မှာ ခဏခဏ ပြောခဲ့တဲ့ `ModelName::factory()->count(3)->make()` ဆိုတဲ့ စာကြောင်းလေးပါပဲ။ ဒီစာကြောင်းလေးက ခေါ်ချင်တိုင်းခေါ်သုံးလို့မရပါဘူး သူက နည်းနည်းချေတယ်။ ကျွန်တော် ဟိုးအပေါ်မှာ ပြောခဲ့တာလေး မှတ်မိ မလားတော့မသိ၊ `HasFactory` trait လေး Model ထဲမှာထည့်ရမယ်ဆိုတာလေးလေ။ မမှတ်မိဘူးမလား ကျွန်တော်လဲ မမှတ်မိဘူး၊ ပြန်ရှာကြည့်နေတာ။ အမ်း အဲ့တာလေး ထည့်ထားရမယ်လို့။ နောက် နှစ်ခု ရောမှတ်မိလား? ကျွန်တော်တော့မှတ်မိတယ်။ `make()` နဲ့ `create()` လေ။ မမှတ်မိရင်နောက်မှပြန်ကြည့်။

**model တစ်ခုတော့ ဆောက်ချင်တယ်၊ database ထဲ တိုက်ရိုက်မထည့်ချင်သေးရင် make() ကိုသုံး**

```php
use App\Models\User;

$user = User::factory()->make(); // ဒီလိုဆိုရင် model instance တစ်ခုပဲပြုလုပ်ပေးမှာ။ // $user->name သုံးလို့ရတယ်။

$users = User::factory()->count(3)->make(); // ဒီလိုဆိုရင် model instance collections တစ်ခု ပြုလုပ်ပေးမှာ။ // foreach ပတ်ပေးရမယ်။
```

စောနက state တွေလဲ လုပ်ခဲ့ကြတယ်လေ၊ ဟုတ်တယ်မလား?။ အခု အဲ့ state တွေကိုသုံးပြီး model ဘယ်လိုလုပ်မလဲ? လုပ်ပြီးရင် ဘယ်လိုထွက်လာမလဲ? ကြည့်ကြမယ်။

```php
$users = User::factory()->count(5)->admin()->make();

// admin user 5 ယောက် ထွက်လာလိမ့်မယ်။
```

## Overriding Attributes

ကျွန်တော်က UserFactory ရဲ့ `definition()` method ထဲမှာ အခုလိုမျိုးရေးခဲ့တယ် -

```php
    return [
        'name' => 'lisa',
    ];
```

ပြီးတော့ `$user = User::factory()->make()` လို့ ခေါ်လိုက်ရင် `$user->name; // lisa ` ဆိုပြီးထွက်လာမှာ။ မဟုတ်ဘူး ကျွန်တော်က သူမကို မေ့မရလို့ သူ့မ နာမည်လေးကိုပဲ ထည့်ချင်တာဆိုရင် လဲ override လုပ်ပြီးရေးလို့ရတယ်။ ရေးရတာကလွယ်ပါတယ်၊ မေ့ရတာကခက်တာ...

ဒီလို ဒီလို -

```php
    $baby = User::factory()->make([
        'name' => 'thin zar wint kyaw',
    ]);
```

နောက်တစ်ခု state တွေသတ်မှတ်တုန်းက `Factory` class ထဲမှာ သွားသတ်မှတ်ခဲ့ကြတယ်ကွယ်။ `admin()`, `suspend()` ဘလာ ဘလာ၊ မှတ်မိတယ်မလား?။ နေအုံးခဏလေး သွားပြန်ကြည့်အုံးမယ်။ ရပြီ..

အခုတစ်ခါမှာ အဲ့ `Factory` class မှာ မသတ်မှတ်ပဲ factory instance ပေါ်မှာလဲ တိုက်ရိုက်သတ်မှတ်လို့ရတယ်။

```php
    $user = User::factory()->state([
        'role' => 'blamer',
    ])->make(); // ဒါဆို blamer user တစ်ယောက်ထွက်လာမယ်
```

အော် Documentation ကပြောတယ်၊ factories ကိုသုံးပြီး model တည်ဆောက်တဲ့အခါ Mass assignment protection က အလုပ်မလုပ်ဘူးတဲ့။ ဘာအရေးကြီးလို့လဲ?။ ဘာမှတော့မကြီးဘူး။ သို့ပေမဲ့ Model တွေ တည်ဆောက်ပြီးလို့ Factory တွေ ရေးတော့မယ်ဆို Mass assignment ကို ကာကွယ်ဖို့ fillable တွေလိုက်ဖြည့်နေရင် အချိန်ကုန်မှာစိုးလို့။

## Persisting Models

`make()` ပြီးသွားတော့ `create()` အလှည့်ပေါ့။ database ထဲကို ထည့်ချင်ရင် `create()` ကိုသုံးရမယ်လို့ပြောခဲ့ပါတယ်။ ဒီနေရာမှာ `create()` ကထည့်တာမဟုတ်ပါဘူး Eloquent ရဲ့ `save()` method ရဲ့ အကူအညီနဲ့ ထည့်ပေးလိုက်တာပါ။ သူလဲ `make()` လိုလဲ override လုပ်လို့ရပါတယ်။

**ဒိနေရာမှာ `create()` လုပ်လိုက်တာနဲ့တော့ database ထဲတန်းမရောက်သေး။ seeder ဆိုတဲ့ အလုပ်သမားလေးတွေက ထည့်ပေးမှရောက်မှာ**

# Sequence

ကျွန်တော်က နမူနာ posts တွေအများကြီးဆောက်ချင်တယ်။ post မှာပါမဲ့ title, content တွေကိုကြိုက်သလိုထည့် ဘာမှမဖြစ်ဘူး။ ဒါပေမဲ့ post တစ်ခုချင်းစီရဲ့ visibility၊ တနည်းအားဖြင့် ဒီ post ရဲ့ အခြေအနေ public, private စတာကို၊ တစ်ခုကို public, တစ်ခုကို private၊ နောက် တစ်ခုကို public, တစ်ခုကို private စသဖြင့် တစ်လှည့်စီထည့်သွားချင်တယ်ဗျာ။ ဒီလိုလုပ်ဖို့ဆို sequence ကို သုံလို့ရတယ်။

```php
use App\Models\Post;
use Illuminate\Database\Eloquent\Factories\Sequence;

$posts = Post::factory()
    ->count(10)
    ->state(new Sequence(
        ['visibility' => 'public'],
        ['visibility' => 'private'],
    ))
    ->create();
```

အပေါ်က ဥပမာမှာ public post 5 ခုနဲ့ pivate post 5 ခု ထွက်လာပါလိမ့်မယ်။ သူက array attribute နှစ်ခုပေးရင် အဲ့နှစ်ခုကိုပဲပတ်နေမှာ၊ သုံးခုပေးထားရင် သုံးခုလုံးကိုပတ်နေမှာပါ။

နောက်တစ်ခု user table မှာ role_id ပါတယ်။ role table ကနေ လှမ်းယူမယ်ပေါ့ဗျာ။ အဲ့ခါကြရင် UserFactory, RoleFactory ဆိုပြီး Factory နှစ်ခုရှိလဲရှိတယ်။ အဲ့တော့ user ရဲ့ role_id နေရာမှာ RoleFactory ကနေ အသစ်ဆောက်လိုက်တဲ့ role ရဲ့ id ကို random ထည့်ချင်တယ်။ ဒီလိုထည့်လို့ရတယ်။

```php
use Illuminate\Database\Eloquent\Factories\Sequence;
$rolesId = Role::pluck('id');

$users = User::factory()
    ->count(10)
    ->state(new Sequence(
        fn (Sequence $sequence) => ['role_id' => $rolesId->random()],
    ))
    ->create();
```

`fn (Sequence $sequence)` လေးကိုသတိထားမိလား အဲ့တာလေးက closure function လေးပါ။ အဲ့ထဲမှာ ထည့်ထားတဲ့ `$sequence` instance လေးမှာ $index ဆိုတဲ့ property လေးရှိတယ်။ သူက ဘယ်နှကြိမ်းပတ်ခဲ့ သလဲ ဆိုတဲ့ အကြီမ်အရေတွက်လေးတွေကို မှတ်ပြီး တိုးတိုးသွားတယ်။ ဒါကဘာလို့ပြောရလဲဆိုတော့ Documentation မှာပါလို့ပေါ့။ စတာ။ ဒီလိုသုံးလို့ရတယ် -

```php
$users = User::factory()
    ->count(10)
    ->state(new Sequence(
        fn (Sequence $sequence) => ['name' => 'Name '.$sequence->index],
    ))
    ->create();
```

အပေါ်က ဥပမာရဲ့ ရလဒ်ဟာ Name0, Name1, Name2 ကနေ Name9 ထိ စတဲ့ နာမည်နဲ့ user 10 ယောက်ရပါလိမ့်မယ်။ ဘာလို့ သုည ကစရတာလဲဆိုတော့ သိမှာပါ။ 1 ကနေစချင်ရင် `$sequence->index + 1` လို့သာရေးလိုက်ပါ။

`state()` method ကြီးတစ်ဆင့်ခံမရေးပဲ `sequence()` ဆိုပြီးတိုက်ရိုက်ရေးလိုရပါတယ်။ သူက နောက်ကွယ်မှာ state() method ကိုပဲလှမ်းခေါ်ပေးသွားတာပါ။ အပေါ်မှာလိုပဲ closure function ထည့်လို့ရပါတယ်။ ဒီမှာတော့ထည့်မပြတော့ဘူး။ ဘာလို့ဆို Documention မှာလဲ မပါလို့။ စတာပါ စာရှည်မှာစိုးလို့။

```php
$users = User::factory()
    ->count(2)
    ->sequence(
        ['name' => 'First User'],
        ['name' => 'Second User'],
    )
    ->create();
```

# Factory Relationships

တစ်ယောက်ထဲ နေတဲ့ Model ကို နမူနာတွေထည့်တာတော့ဟုတ်ပြီ။ Relationships တွေပါတဲ့ Model ကိုကြတော့ဘယ်လိုလုပ်မလဲ။ ဒီအကြောင်းကိုဆက်သွားပါမယ်။

### HasMany Relationship

user တစ်ယောက်က post တွေအများကြီးတင်နိုင်တယ်ဗျာ။ post သုံးခုတင်ထားတဲ့ user တစ်ယောက်ကို ဖန်တီးချင်တယ်။ `has()` ကိုသာသုံးလိုက်။ အဲ့ `has()` method ထဲမှာ Factory instance တစ်ခုထည့်ပေးလို့ရတယ်။ ဥပမာကိုကြည့်လိုက် -

```php
use App\Models\Post;
use App\Models\User;

$user = User::factory()
    ->has(Post::factory()->count(3))
    ->create();
```

ဒါဆို post 3 ခု တင်ထားတဲ့ user တစ်ယောက်ရပါလိမ့်မယ်။ တစ်ခုရှိတာက `has()` method ထဲကို `Post::factory()` ထည့်လိုက်တဲ့အခါ Laravel က User Model ထဲမှာ `post()` ဆိုတဲ့ relation သတ်မှတ်ထားသလားဆိုတာ သွားရှာပြီး ဖန်တီးပေးတာပါ။ လိုအပ်ရင် သင်စိတ်ကြိုက် သတ်မှတ်ထားတဲ့ relation နာမည် သတ်မှတ်လို့ရပါတယ်။ ဒီလိုပါ -

```php
$user = User::factory()
    ->has(Post::factory()->count(3), 'posts')
    ->create();
```

သူ့မှာလဲ state တွေပါထည့်လို့ရသေးတယ်။ ဥပမာဗျာ ဘာသာရပ် ငါးခု သင်ရတဲ့ ကျောင်းသား တစ်ယောက်ကို ဖန်တီးချင်တယ်။ ဘာသာရပ် ငါးခု လုံးက ကျောင်းသား လက်ရှိရောက်နေတဲ့ grade level ဖြစ်ရမယ်။ ဆိုလိုတာ ကျောင်းသားက သုံးတန်း ဆိုရင် သုံးတန်းမှာသင်တဲ့ ဘာသာရပ်တွေပဲဖြစ်ရမယ်ပေါ့။ ဒါကို ဒီလို ရေးလို့ရတယ် -

```php
$student = Student::factory()
    ->has(
        Subject::factory()
            ->count(5)
            ->state(function (array $attributes, Student $student) {
                return ['grade_level' => $student->grade_level];
            })
    )
    ->create();
```

### Using Magic Methods

နောက်ပိုလွယ်တာရှိတယ်။ သူကတော့ Magic Factory Relationship Method လို့ခေါ်တယ်။ သင်က Student Model ထဲမှာ `subjects()` ဆိုပြီး Student နဲ့ Subject ကို ချိတ်ထားခဲ့မယ်ဆိုရင် အခုလို သုံးလို့ရတယ် -

```php
$student = Student::factory()
    ->hasSubjects(3)
    ->create();
```

သူ့ကိုလဲ သက်ဆိုင်ရာ Model ပေါ်လိုက်ပြီးတော့ array attributes တွေကိုလဲ override လုပ်လို့ရသေးတယ်ဗျ။ ဒိခါ User, Post နဲ့ပြန်ပြမယ်။

```php
$user = User::factory()
    ->hasPosts(3, [
        'published' => false,
    ])
    ->create();
```

အကယ်၍ array attribute တစ်ခုမကပဲ အများကြီးထည့်လိုက်ရင် အလှည့်ကျစီထည့်ပေးသွားမှာ။ `sequence()` တုန်းကလိုပေါ့။

```php
$user = User::factory()
    ->hasPosts(
        ['title' => 'First Post'],
        ['title' => 'Second Post'],
        ['title' => 'Third Post'],
    )
    ->create();
```

closure function နဲ့ state ပေါ်မူတည်ပြီး ပြောင်းလဲတာတွေလဲ လုပ်လို့ရသေးတယ်။

```php
$student = Student::factory()
    ->hasSubjects(5, function (array $attributes, Student $student) {
        return ['grade_level' => $student->grade_level];
    })
    ->create();
```

### Belogns To Relationship

စောနက HasMany ရဲ့ ဆန့်ကျင်ဘက်ဖြစ်တဲ့ Belongs To အလှည့်ပေါ့။ သူကကြတော့ `for()` ကိုသုံးရတာ။ ဒီလို -

```php
use App\Models\Post;
use App\Models\User;

$posts = Post::factory()
    ->count(3)
    ->for(User::factory()->state([
        'name' => 'Jessica Archer',
    ]))
    ->create();
```

သူအဓိပ္ပာယ်က Jessica Archer လို့အမည်ရတဲ့ user တစ်ယောက် အတွက် post ၃ ခုဖန်တီးတာ။ အကယ်၍ သင်က ဖန်တီးပြီးသား user တစ်ယောက်ရှိတယ်ဆိုရင်လည်း အဲ့ user ကို ယူသုံးလို့ရတယ်။ ဒီလို -

```php
$user = User::factory()->create();

$posts = Post::factory()
    ->count(3)
    ->for($user)
    ->create();
```

`for()` မှာလဲ Magic Factory Relationship Method ရှိတယ် အတူတူပါပဲ လုပ်ဆောင်နိုင်တာတွေက။

```php
$posts = Post::factory()
    ->count(3)
    ->forUser([
        'name' => 'Jessica Archer',
    ])
    ->create();


// Closure-base
use App\Models\Post;
use App\Models\User;

$post = Post::factory()
    ->state(['type' => 'Premium'])
    ->for(User::factory()->state(function (array $attributes, Post $post) {
        return ['level' => ($post->type === 'Premium') ? 'VIP' : 'Free'];
    }))
    ->create();
```

### Many To Many Relationships

သူက hasMany နဲ့ တူတူပဲ has() ကိုသုံးရတာပါ။ ဘာကွာလဲဆိုတာကို ဥပမာလေးကိုကြည့်ပါ -

```php
use App\Models\Role;
use App\Models\User;

$user = User::factory()
    ->has(Role::factory()->count(3))
    ->create();
```

ဟင် ဥပမာ မှာတော့ ဘာမှ မကွာဘူး။ ဒါဆိုသေချာတယ် ဝေးကွာသွားတာပဲ။ စတာပါ။ ဥပမာကို ကြည့်လိုက်ပါ has(Role::factory()....) ကိုတွေ့တယ်မလား။ ဒါကြောင့် Laravel က User Model ထဲမှာ roles() ဆိုတဲ့ relationship method ကိုရှာတယ်။ တွေ့ပြီပေါ့ဗျာ။ တစ်ခါ သူတို့ရဲ့ relation type ကိုကြည့်တယ် One To Many လား၊ Many To Many လား။ One To Many ဆိုရင်တော့ Role သုံးခုရှိတဲ့ User တစ်ယောက် ဖန်တိးပေးတာနဲ့ သူ့တာဝန်ပြီးပြီ။ အကယ်၍ Many To Many ဆိုရင် user တစ်ယောက် နဲ့ role သုံးခုကို သက်ဆိုင်တဲ့ pivot table ထဲကို အလိုလျောက်ထည့်ပေးတယ်။

သင်တွေးမိမလားတော့မသိ ကျွန်တော်တော့တွေးမိတယ်။ Laravel ရဲ့ အလိုလျောက်လုပ်ဆောင်ပေးသွားတယ် ဆိုတဲ့ စာသားက စိတ်ချမ်းမြေ့စရာကောင်းပေမဲ့ တစ်ဖက်ကလဲ ကျောချမ်းစရာဗျ။ ဘာလို့လဲဆိုတော့ Laravel က သူ့ဘာ့သူ လုပ်တော့မယ်ဆိုရင် Naming Convention တွေမကိုက်ညီရင် စိတ်ကောက်ပြိး မလုပ်ပေးတော့ဘူးဗျ။ ကျွန်တော်ဒီလို အတွေးလွန်သွားတယ်။ pivot ထဲကို အလိုလျောက်ထည့်ပေးတာတော့ ဟုတ်ပါပြီ ကိုယ်ပေးထားတဲ့ pivot နာမည်က သူလိုချင်တဲ့ အတိုင်းရှိမနေရင် ဘယ်လိုလုပ်မလဲ။ ကျွန်တော့်လို တွေးနေတဲ့ သူတွေ ကိုယ့်ခေါင်းကိုပြန်ရိုက်သင့်ပါတယ်။ ကျွန်တော်လဲရိုက်လိုက်ပါတယ်။ အဲ့လို အတွေးမလွန်တဲ့သူတွေကတော့ ချီးကျူးပါတယ်ဗျ။ ဘာလို့ဆို Model မှာ Relation သတ်မှတ်ထဲက pivot နာမည်ကို စိတ်ကြိုက်ပေးလို့ရနေတာပါ။ ဒီမှာလဲ has() က သတ်မှတ်ထားတဲ့ pivot ကိုပဲသူတိတိကျကျ ထည့်ပေးမှာမို့ စိတ်မပူရပါဘူးဗျ။ ဒီ Relationship တွေကို သိချင်ရင် Eloquetn ORM အောက်က Relationships မှာသွားဖတ်နိုင်ပါတယ်။ ဒီလိုလေးလေ -

```php
// User.php Model ထဲမှာ
public function roles()
{
    // ဒုတိယ parameter မှာ pivot table နာမည်ကို ထည့်ပေးခဲ့ရင် ဒီနာမည်နဲ့ pivot ကိုရှာပြီးထည့်ပေးမှာပါ။
    return $this->belongsToMany(Role::class, 'user_roles_map', 'u_id', 'r_id');
}
```

### Pivot Table Attribute

ကျွန်တောတို့ Many To Many Relation တစ်ချို့ရဲ့ pivot table တွေမှာ column အပိုတွေပါတတ်တယ်။ ဥပမာ user တစ်ယောက်က group တွေအများကြီး join လို့ရတယ်၊ group တစ်ခုမှာလဲ users တွေအများကြီးရှိတယ်။ အဲ့တာအပြင် user တစ်ယောက်က group တစ်ခုကို ဘယ်အချိန်က join ခဲ့တာလဲ သူက အဲ့ group မှာ member လား၊ admin လား စတဲ့ အပို column တွေထည့်ထားတယ်ဆိုပါတော့။ ဒါဆို hasAttached() ကိုသုံးရမယ်ဗျ။ hasAttached() ဟာ pivot table ရဲ့ attributes တွေကို ဒုတိယ argument အနေနဲ့ ထည့်ပေးရပါမယ်။ ဒီလိုပါ -

```php
use App\Models\User;
use App\Models\Group;

$user = User::factory()
    ->hasAttached(
        Group::factory()->count(3),
        [
            'role' => 'member',          // Pivot table ထဲက role column အတွက်
            'joined_at' => now(),        // Pivot table ထဲက joined_at column အတွက်
        ]
    )
    ->create();
```

Closure Function တွေလဲရတာပေါ့။ ရှိပြီးသား model instance ကိုလဲထည့်သုံးလို့ရတယ်။

```php
use App\Models\User;
use App\Models\Group;

$groups = Group::factory()->count(3)->create();

$user = User::factory()
    ->state(['type' => 'Official']) // User က Official ဖြစ်
    ->hasAttached(
        $groups,

        fn (User $user) => [
            'role' => ($user->type === 'Official') ? 'admin' : 'member',
            'joined_at' => now(),
        ]
    )
    ->create();
```
