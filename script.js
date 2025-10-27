// script.js
document.addEventListener("DOMContentLoaded", function () {
  try {
    const messageEl = document.getElementById("message");
    if (!messageEl) {
      console.error('Element with id="message" not found. Make sure your HTML has: <p id="message"></p>');
      return;
    }

    const text = "I miss you and I am sorry, mujhe pata hai ki mujhe tumhe block nahi karna chahiye tha, but maine tumhe clear bol diya tha ki kuch cheeze mujhe bilkul pasand nahi, par har baar tum unhi cheezon ko baar-baar karte ho aur mujhe yeh baat bilkul bhi pasand nahi. Galti sirf meri nahi, tumhari bhi hai. Tumne mujhe Free Fire me unfriend kiya aur it hurted me so bad.. I hate you. Haan, tumhara wo dost bakchodi karke mujhe uska gf bola, jo ki obviously tumhe pata chal hi gaya hoga ki bas prank tha.. but still yeh mera last text hai kyunki shayad ab tum mere bina reh sakte ho, aur main is baat se khush bhi hoon. Sach bolo toh hume kabhi ek-dusre se milna hi nahi chahiye tha.. I know main ek number ki chutiya hoon ki tumpe trust kiya.. lol tumne cheat kiya, picture tak fake di, yahi nahi mujhe toh tumhara real name tak nahi malum. But it’s okay, ab jo ho gaya vo badal nahi sakte. Once again sorry agar meri kisi baat ka bura laga ho and good-bye ❤";

    let idx = 0;
    const speed = 60; // ms per character

    function type() {
      if (idx < text.length) {
        // Use textContent to avoid HTML injection
        messageEl.textContent += text.charAt(idx);
        idx++;
        setTimeout(type, speed);
      }
    }

    // start fresh
    messageEl.textContent = "";
    type();
  } catch (err) {
    console.error("Typing script error:", err);
  }
});