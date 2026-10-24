# Speaks each line of an input file with the Windows zh-TW voice (to nowhere) and prints the
# phonemes (zhuyin) the voice chose, one output line per input line.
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
    return sb.ToString();
  }
}
"@
$lines = Get-Content -Encoding UTF8 $InFile
$out = foreach ($l in $lines) { [Ph]::Run($l) }
Set-Content -Encoding UTF8 $OutFile $out
