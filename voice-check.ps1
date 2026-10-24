# Speaks each line of an input file with the Windows zh-TW voice (to nowhere) and prints the
# phonemes (zhuyin) the voice chose, as "<line number><TAB><phonemes>", one line per input line.
# The line number lets voice-check.js match results even if a line fails.
param([string]$InFile, [string]$OutFile)
Add-Type -AssemblyName System.Speech
Add-Type -ReferencedAssemblies System.Speech -TypeDefinition @"
using System.Text;
using System.Speech.Synthesis;
public static class Ph {
  public static string Run(string text) {
    var sb = new StringBuilder();
    using (var s = new SpeechSynthesizer()) {
      s.SelectVoice("Microsoft Hanhan Desktop");
      s.SetOutputToNull();
      s.PhonemeReached += (o, e) => sb.Append(e.Phoneme).Append(' ');
      s.Speak(text);
    }
    return sb.ToString().Replace("\r", " ").Replace("\n", " ");
  }
}
"@
$lines = [IO.File]::ReadAllLines($InFile, [Text.Encoding]::UTF8)
$out = New-Object System.Collections.Generic.List[string]
for ($i = 0; $i -lt $lines.Length; $i++) {
  try { $ph = [Ph]::Run($lines[$i]) } catch { $ph = 'ERROR' }
  $out.Add("$i`t$ph")
}
[IO.File]::WriteAllLines($OutFile, $out, (New-Object Text.UTF8Encoding $false))
